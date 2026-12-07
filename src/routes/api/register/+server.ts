import { json, error } from '@sveltejs/kit';
import { z } from 'zod';
import type { RequestHandler } from './$types';
import { db, REG_TABLE, getUniqueIdentificationNumber } from '$lib/server/supabase';
import { notifyEventLoop } from '$lib/server/eventloop';
import {
	PRICING,
	RACES,
	LEGEND_MIN_AGE,
	ageOnRaceDay,
	resolveCategory,
	isFreeDistrict,
	bookingCode,
	EVENT
} from '$lib/config/event';

const schema = z.object({
	first_name: z.string().min(1).max(60),
	last_name: z.string().max(60).optional().default(''),
	email: z.string().email().optional().or(z.literal('')),
	mobile: z.string().regex(/^\d{7,15}$/),
	gender: z.enum(['Male', 'Female']),
	race: z.enum(RACES),
	date_of_birth: z.string().min(1),
	pincode: z.string().optional().default(''),
	state: z.string().optional().default(''),
	city: z.string().min(1),
	blood_group: z.string().optional().default(''),
	occupation: z.string().optional().default(''),
	emergency_contact_name: z.string().optional().default(''),
	emergency_contact_number: z.string().optional().default(''),
	id_type: z.string().optional().default(''),
	govt_id: z.string().optional().default(''),
	t_shirt_size: z.string().optional().default(''),
	wants_tshirt: z.boolean().default(false),
	is_from_narayanpur: z.boolean().default(false),
	is_international: z.boolean().default(false),
	// optional client-captured attribution (utm, referrer, screen, timezone…)
	meta: z.record(z.string(), z.unknown()).optional()
});

const DEVICE_COOKIE = 'mad_device';

export const POST: RequestHandler = async ({ request, cookies, getClientAddress }) => {
	if (EVENT.registrationStatus !== 'OPEN') error(403, 'Registration is not open');

	const parsed = schema.safeParse(await request.json());
	if (!parsed.success) error(400, 'Invalid registration data');
	const d = parsed.data;
	if (d.race === 'LEGEND' && (ageOnRaceDay(d.date_of_birth) ?? 0) < LEGEND_MIN_AGE) {
		error(400, `Legend Run is for runners aged ${LEGEND_MIN_AGE}+ on race day`);
	}

	// Persistent first-party device cookie (1 year) — set on first registration.
	let deviceId = cookies.get(DEVICE_COOKIE);
	if (!deviceId) {
		deviceId = crypto.randomUUID();
		cookies.set(DEVICE_COOKIE, deviceId, {
			path: '/',
			maxAge: 60 * 60 * 24 * 365,
			httpOnly: true,
			sameSite: 'lax'
		});
	}

	let ip: string | null = null;
	try {
		ip = getClientAddress();
	} catch {
		ip = request.headers.get('x-forwarded-for');
	}

	const meta = {
		device_id: deviceId,
		ip,
		user_agent: request.headers.get('user-agent'),
		referer: request.headers.get('referer'),
		accept_language: request.headers.get('accept-language'),
		registered_at: new Date().toISOString(),
		...(d.meta ? { client: d.meta } : {})
	};

	const free = isFreeDistrict(d.city, d.is_from_narayanpur, d.pincode);
	const amount = (free ? 0 : PRICING.registrationFee) + (d.wants_tshirt ? PRICING.tshirtFee : 0);
	const race_category = resolveCategory(d.city, d.gender, d.race);
	const prefix = bookingCode(d.race, d.gender, d.city, d.is_from_narayanpur);

	const row = {
		first_name: d.first_name,
		last_name: d.last_name,
		email: d.email || null,
		mobile: d.mobile,
		gender: d.gender,
		date_of_birth: d.date_of_birth || null,
		pincode: d.pincode || null,
		state: d.state || null,
		city: d.city,
		blood_group: d.blood_group || null,
		occupation: d.occupation || null,
		emergency_contact_name: d.emergency_contact_name || null,
		emergency_contact_number: d.emergency_contact_number || null,
		id_type: d.id_type || null,
		govt_id: d.govt_id || null,
		race_category,
		t_shirt_size: d.wants_tshirt ? d.t_shirt_size || null : null,
		wants_tshirt: d.wants_tshirt,
		is_from_narayanpur: d.is_from_narayanpur,
		is_international: d.is_international,
		amount,
		payment_status: amount === 0 ? 'OFFLINE' : 'PENDING',
		meta
	};

	// Sequential ids can collide under concurrent inserts — retry on duplicate,
	// and as a last resort append a random char so a registration never fails.
	let identification_number = '';
	let dbErr = null;
	for (let attempt = 0; attempt < 12; attempt++) {
		identification_number = await getUniqueIdentificationNumber(prefix);
		if (attempt >= 8) {
			identification_number += 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random() * 24)];
		}
		({ error: dbErr } = await db()
			.from(REG_TABLE)
			.insert({ identification_number, ...row }));
		if (!dbErr || dbErr.code !== '23505') break;
	}

	if (dbErr) {
		console.error('[api/register] insert failed', dbErr);
		error(500, 'Could not save registration');
	}

	// Free registration is confirmed right away: EventLoop sends the email + WhatsApp.
	if (amount === 0) await notifyEventLoop(identification_number);

	return json({ id: identification_number, amount, race_category, free: amount === 0 });
};
