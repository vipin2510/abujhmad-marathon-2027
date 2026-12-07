import { json } from '@sveltejs/kit';
import { z } from 'zod';
import nodemailer from 'nodemailer';
import axios from 'axios';
import type { RequestHandler } from './$types';
import { EVENT } from '$lib/config/event';

const schema = z.object({
	id: z.string().min(1),
	name: z.string().default(''),
	email: z.string().email().optional().or(z.literal('')),
	phone: z.string().optional().default(''),
	category: z.string().optional().default('')
});

async function sendEmail(to: string, name: string, id: string, category: string) {
	if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS || !to)
		return false;
	const transporter = nodemailer.createTransport({
		host: process.env.SMTP_HOST,
		port: Number(process.env.SMTP_PORT ?? 465),
		secure: (process.env.SMTP_SECURE ?? 'true') === 'true',
		auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
	});
	const html = `
		<div style="font-family:sans-serif;max-width:560px;margin:auto">
			<h2 style="color:#1f7a3d">${EVENT.name} ${EVENT.year} — ${EVENT.edition}</h2>
			<p>Namaste ${name || 'Runner'},</p>
			<p>Your registration is confirmed. 🎉</p>
			<p><b>Registration ID:</b> ${id}<br/>
			<b>Category:</b> ${category || '21 KM'}<br/>
			<b>Date:</b> ${EVENT.dateLabel}<br/>
			<b>Venue:</b> ${EVENT.startPoint}, ${EVENT.venue}</p>
			<p>Collect your bib at the Bib Expo (${EVENT.bibExpoLabel}) with this ID.</p>
			<p>See you at the start line!<br/>Team ${EVENT.name}</p>
		</div>`;
	await transporter.sendMail({
		from: process.env.SMTP_FROM ?? `${EVENT.name} <${process.env.SMTP_USER}>`,
		to,
		subject: `You're registered — ${EVENT.name} ${EVENT.year} (ID: ${id})`,
		html
	});
	return true;
}

async function sendWhatsApp(phone: string, name: string, id: string, category: string) {
	if (!process.env.WP_USER || !process.env.WP_PASS || !process.env.WP_SENDER || !phone)
		return false;
	// bhashsms template with {0}=name {1}=id {2}=category placeholders
	const text = (process.env.WP_TEMPLATE ?? '{0}, your {reg} is confirmed. ID {1}, Category {2}.')
		.replace('{0}', name)
		.replace('{1}', id)
		.replace('{2}', category)
		.replace('{reg}', `${EVENT.name} registration`);
	await axios.get('https://bhashsms.com/api/sendmsg.php', {
		params: {
			user: process.env.WP_USER,
			pass: process.env.WP_PASS,
			sender: process.env.WP_SENDER,
			phone,
			text,
			priority: 'wa',
			stype: 'normal'
		}
	});
	return true;
}

export const POST: RequestHandler = async ({ request }) => {
	const parsed = schema.safeParse(await request.json());
	if (!parsed.success) return json({ ok: false, error: 'invalid' }, { status: 400 });
	const d = parsed.data;

	const results = await Promise.allSettled([
		sendEmail(d.email || '', d.name, d.id, d.category),
		sendWhatsApp(d.phone || '', d.name, d.id, d.category)
	]);
	results.forEach((r) => r.status === 'rejected' && console.error('[send-confirmation]', r.reason));

	return json({
		ok: true,
		email: results[0].status === 'fulfilled' && results[0].value,
		whatsapp: results[1].status === 'fulfilled' && results[1].value
	});
};
