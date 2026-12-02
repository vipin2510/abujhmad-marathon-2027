import { json, error } from '@sveltejs/kit';
import { z } from 'zod';
import type { RequestHandler } from './$types';
import { getPaymentProvider } from '$lib/server/payment';

const schema = z.object({
	kind: z.enum(['individual', 'team']),
	id: z.string().min(1),
	amount: z.number().int().nonnegative(),
	name: z.string().min(1),
	email: z.string().optional().default(''),
	phone: z.string().min(1)
});

export const POST: RequestHandler = async ({ request, url }) => {
	const parsed = schema.safeParse(await request.json());
	if (!parsed.success) error(400, 'Invalid order data');
	const d = parsed.data;

	const appUrl = process.env.PUBLIC_APP_URL || url.origin;
	const provider = getPaymentProvider();
	try {
		const result = await provider.createOrder({ ...d, appUrl });
		return json(result);
	} catch (e) {
		console.error('[api/create-order] provider failed', e);
		error(502, 'Payment initiation failed');
	}
};
