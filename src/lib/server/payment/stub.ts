import type { PaymentProvider } from './types';

// Default provider: no real gateway. Marks the registration paid immediately so
// the site can launch before PayU/ICICI credentials are finalised.
export const stubProvider: PaymentProvider = {
	name: 'stub',
	async createOrder(input) {
		const cb = new URL('/api/payment-callback', input.appUrl);
		cb.searchParams.set('provider', 'stub');
		cb.searchParams.set('id', input.id);
		cb.searchParams.set('kind', input.kind);
		cb.searchParams.set('success', 'true');
		return { mode: 'redirect', url: cb.toString() };
	},
	async verifyCallback({ url }) {
		return {
			success: url.searchParams.get('success') === 'true',
			id: url.searchParams.get('id') ?? '',
			kind: (url.searchParams.get('kind') as 'individual' | 'team') ?? 'individual'
		};
	}
};
