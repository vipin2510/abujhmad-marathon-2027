// Legal content for AbujhMAD Marathon 2027. Adapted for the event (organiser,
// registration, Chhattisgarh jurisdiction). English only — legal text is not
// machine-translated. Edit here to update /terms, /privacy and /refund.

export type LegalSection = { heading?: string; body: string[] };
export type LegalDoc = { title: string; lead: string; updated: string; sections: LegalSection[] };

const ORG = 'AbujhMAD Marathon';
const COMPANY = 'Narayanpur Administration & Police, Narayanpur';
const EMAIL = 'support@runabhujhmad.in';
const UPDATED = 'December 2026';

export const TERMS: LegalDoc = {
	title: 'Terms & Conditions',
	lead: 'Please read these terms carefully before registering for or using the AbujhMAD Marathon website.',
	updated: UPDATED,
	sections: [
		{
			heading: 'Overview',
			body: [
				`This website is operated by ${COMPANY} ("we", "us", "our") for the ${ORG}, Chhattisgarh. By visiting our site and/or registering for the event, you engage our services and agree to be bound by these Terms & Conditions, including the Privacy Policy, Shipping Policy and Refund Policy referenced here.`,
				`If you do not agree to all of these terms, you may not access the website or register. We may update or replace any part of these terms by posting changes to this page; it is your responsibility to review them periodically. Your continued use after changes are posted constitutes acceptance.`
			]
		},
		{
			heading: '1. Eligibility',
			body: [
				`By registering, you confirm that you are at least 16 years of age (runners under 18 require a guardian’s consent), that you are medically fit to participate in a running event, and that the information you provide is true and complete.`,
				`You may not use this website for any unlawful or unauthorised purpose, and you must not transmit any malicious code or attempt to interfere with the security of the website.`
			]
		},
		{
			heading: '2. Registration',
			body: [
				`Registration is confirmed only after successful payment (where applicable) or after a free registration is saved for eligible Narayanpur-district runners. We reserve the right to refuse, limit or cancel any registration at our discretion, including suspected duplicate or fraudulent entries.`,
				`Your registration (bib) is personal to you and is non-transferable. You agree to provide current, complete and accurate information and to keep it updated so we can contact you about the event.`
			]
		},
		{
			heading: '3. Fees & changes',
			body: [
				`Registration fees and any optional add-ons (such as the event T-shirt) are displayed at the time of registration and are subject to change without notice. All fees are governed by our Refund Policy.`,
				`We reserve the right to modify, postpone or discontinue any part of the event or its services at any time without notice, and shall not be liable for any such modification, postponement or discontinuance.`
			]
		},
		{
			heading: '4. Participant responsibility & assumption of risk',
			body: [
				`Running is a strenuous activity. You participate entirely at your own risk and confirm you are in good health and have trained appropriately. You are responsible for your own safety and for following the instructions of event officials, marshals and medical staff.`,
				`You consent to receive first aid and emergency medical treatment if required during the event, at your own cost for any onward or specialist care.`
			]
		},
		{
			heading: '5. Image & media rights',
			body: [
				`You grant the organisers the right to use photographs, video and other recordings of you taken during event-related activities for promotion, reporting and archival purposes, without compensation.`
			]
		},
		{
			heading: '6. Third-party services & links',
			body: [
				`Payments are processed by our payment gateway (Razorpay / HDFC Bank CollectNow), and confirmations may be sent through our ticketing partner. These providers have their own terms and privacy policies, which we recommend you review. We are not responsible for the content or practices of third-party websites linked from our site.`
			]
		},
		{
			heading: '7. Disclaimer & limitation of liability',
			body: [
				`The website and services are provided "as is" and "as available" without warranties of any kind. We do not guarantee that the service will be uninterrupted, timely, secure or error-free.`,
				`To the maximum extent permitted by law, the organisers and their officials, employees, partners and service providers shall not be liable for any injury, loss, claim, or any direct, indirect, incidental, special or consequential damages arising from your participation in the event or your use of this website.`
			]
		},
		{
			heading: '8. Indemnification',
			body: [
				`You agree to indemnify and hold harmless the organisers and their officials, partners and service providers from any claim or demand arising out of your breach of these terms, your violation of any law, or your participation in the event.`
			]
		},
		{
			heading: '9. Governing law',
			body: [
				`These Terms & Conditions are governed by the laws of India and subject to the jurisdiction of the courts of Chhattisgarh.`
			]
		},
		{
			heading: '10. Contact',
			body: [`Questions about these Terms & Conditions can be sent to ${EMAIL}.`]
		}
	]
};

export const PRIVACY: LegalDoc = {
	title: 'Privacy Policy',
	lead: 'How AbujhMAD Marathon collects, uses and protects the information you provide when you register.',
	updated: UPDATED,
	sections: [
		{
			heading: 'What information we collect',
			body: [
				`When you register, we collect the personal information you give us — such as your name, date of birth, gender, mobile number, email, city/pincode, emergency contact and race category. When you browse the site, we automatically receive limited technical information such as your IP address, browser/device details and a device identifier, to help us run and secure the service.`
			]
		},
		{
			heading: 'How we use it',
			body: [
				`We use your information to process your registration, confirm your entry, send you your bib/ticket and event updates, manage participation and safety at the event, and for reporting and record-keeping. We use it only for the purposes for which you provided it.`
			]
		},
		{
			heading: 'Consent',
			body: [
				`By providing your information to complete a registration, you consent to our collecting and using it for that purpose. You may withdraw consent or request access, correction or deletion of your information at any time by contacting ${EMAIL}.`
			]
		},
		{
			heading: 'Payments',
			body: [
				`Payments are processed by Razorpay / HDFC Bank CollectNow. We do not store your card details. Card data is encrypted under the PCI-DSS standard during processing and is used only as long as necessary to complete your transaction.`
			]
		},
		{
			heading: 'Confirmations & ticketing',
			body: [
				`To issue your ticket and send your confirmation (email with PDF ticket and WhatsApp with a check-in QR code), we share the necessary details (name, email, phone, race category and amount) with our ticketing partner, EventLoop. They process this only to deliver your ticket and check-in.`
			]
		},
		{
			heading: 'Disclosure',
			body: [
				`We may disclose your personal information if required to do so by law, or if you violate our Terms & Conditions. We do not sell your personal information.`
			]
		},
		{
			heading: 'Cookies',
			body: [
				`We use a cookie to maintain your session and a device identifier to help prevent duplicate or fraudulent registrations. These are not used to track you on other websites.`
			]
		},
		{
			heading: 'Security',
			body: [
				`We take reasonable precautions and follow industry best practices to protect your information from loss, misuse or unauthorised access.`
			]
		},
		{
			heading: 'Changes & contact',
			body: [
				`We may update this Privacy Policy from time to time; changes take effect when posted here. For any privacy question or request, contact ${EMAIL}.`
			]
		}
	]
};

export const SHIPPING: LegalDoc = {
	title: 'Shipping & Delivery Policy',
	lead: 'The AbujhMAD Marathon does not ship any physical products. Your ticket is delivered digitally and your race kit is collected in person.',
	updated: UPDATED,
	sections: [
		{
			heading: 'No shipping of goods',
			body: [
				`The AbujhMAD Marathon is an event registration — no physical products are sold, shipped or couriered. There are no shipping or delivery charges of any kind.`
			]
		},
		{
			heading: 'Digital confirmation',
			body: [
				`As soon as your registration is confirmed, your confirmation is delivered digitally — an email with your PDF ticket and a WhatsApp message with your check-in QR code — usually within a few minutes, to the email and mobile number you provided.`
			]
		},
		{
			heading: 'Race kit & T-shirt collection',
			body: [
				`Your race bib and race kit, including the optional event T-shirt if purchased, are collected in person at the Bib Expo in Narayanpur before race day. They are not posted or couriered. Please bring your registration ID / QR code (and a valid photo ID) to collect your kit. Expo dates and venue are published on the Schedule page.`
			]
		},
		{
			heading: 'Contact',
			body: [`For any question about kit collection, contact ${EMAIL}.`]
		}
	]
};

export const REFUND: LegalDoc = {
	title: 'Refund Policy',
	lead: 'All registration fees for the AbujhMAD Marathon are non-refundable.',
	updated: UPDATED,
	sections: [
		{
			heading: 'No refunds',
			body: [
				`All registration fees and optional add-on charges (such as the event T-shirt) paid for the AbujhMAD Marathon are non-refundable and non-transferable. By completing your registration you acknowledge and accept this policy.`
			]
		},
		{
			heading: 'This includes',
			body: [
				`No refund will be provided if you are unable to participate for any reason — including injury, illness, travel issues, personal reasons, a no-show on race day, disqualification, or a change of mind. Registrations cannot be transferred to another person or deferred to a future edition at the participant’s request.`
			]
		},
		{
			heading: 'If the event is postponed or cancelled',
			body: [
				`If the organisers postpone or reschedule the event, your registration will automatically be carried forward to the new date; no cash refund will be issued. In the rare event of full cancellation by the organisers, any refund decision will be made solely by the organisers and communicated on this website.`
			]
		},
		{
			heading: 'Duplicate or failed payments',
			body: [
				`If you are charged more than once for the same registration due to a technical error, or money is deducted without a confirmed registration, write to ${EMAIL} with your payment details and we will verify and return any genuine duplicate/failed charge.`
			]
		},
		{
			heading: 'Contact',
			body: [`For any payment query, contact ${EMAIL}.`]
		}
	]
};
