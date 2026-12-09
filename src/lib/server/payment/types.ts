export interface CreateOrderInput {
	id: string; // identification_number
	amount: number; // in rupees
	name: string;
	email: string;
	phone: string;
	appUrl: string; // base URL for callbacks
}

// How the browser should proceed to pay.
export type CreateOrderResult =
	| { mode: 'redirect'; url: string } // navigate straight to this URL
	| { mode: 'form'; url: string; fields: Record<string, string> } // auto-POST these fields
	| {
			mode: 'checkout'; // open Razorpay Checkout modal in-page
			keyId: string;
			orderId: string;
			amount: number; // paise
			name: string;
			email: string;
			phone: string;
	  }
	| {
			mode: 'cashfree'; // open Cashfree checkout via its JS SDK
			paymentSessionId: string;
			env: 'production' | 'sandbox';
	  };

export interface VerifyInput {
	url: URL;
	body: Record<string, string>;
}

export interface VerifyResult {
	success: boolean;
	id: string;
}

export interface PaymentProvider {
	name: string;
	createOrder(input: CreateOrderInput): Promise<CreateOrderResult>;
	verifyCallback(input: VerifyInput): Promise<VerifyResult>;
}
