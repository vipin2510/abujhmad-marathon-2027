import type { PaymentProvider } from './types';
import { stubProvider } from './stub';
import { payuProvider } from './payu';
import { iciciProvider } from './icici';
import { razorpayProvider } from './razorpay';
import { cashfreeProvider } from './cashfree';

// Swap gateways by setting PAYMENT_PROVIDER=stub|payu|icici|razorpay|cashfree.
// Defaults to stub so the site works before any gateway credentials are wired.
export function getPaymentProvider(): PaymentProvider {
	switch ((process.env.PAYMENT_PROVIDER ?? 'stub').toLowerCase()) {
		case 'payu':
			return payuProvider;
		case 'icici':
			return iciciProvider;
		case 'razorpay':
			return razorpayProvider;
		case 'cashfree':
			return cashfreeProvider;
		default:
			return stubProvider;
	}
}

export type { PaymentProvider } from './types';
