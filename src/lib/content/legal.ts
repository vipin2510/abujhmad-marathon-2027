// Legal content for AbujhMAD Marathon 2027 — bilingual (English + Hindi).
// Operator: Narayanpur Administration & Police. Edit here to update the pages.
import type { Locale } from '$lib/i18n/dict';

export type LegalSection = { heading?: string; body: string[] };
export type LegalDoc = { title: string; lead: string; updated: string; sections: LegalSection[] };
export type BilingualDoc = Record<Locale, LegalDoc>;

const EMAIL = 'support@runabhujhmad.in';
const UPDATED_EN = 'December 2026';
const UPDATED_HI = 'दिसंबर 2026';

export const TERMS: BilingualDoc = {
	en: {
		title: 'Terms & Conditions',
		lead: 'Please read these terms carefully before registering for or using the AbujhMAD Marathon website.',
		updated: UPDATED_EN,
		sections: [
			{
				heading: 'Overview',
				body: [
					`This website is operated by Narayanpur Administration & Police, Narayanpur ("we", "us", "our") for the AbujhMAD Marathon, Chhattisgarh. By visiting our site and/or registering for the event, you agree to be bound by these Terms & Conditions, including the Privacy Policy, Shipping Policy and Refund Policy referenced here.`,
					`If you do not agree to all of these terms, you may not access the website or register. We may update any part of these terms by posting changes to this page; your continued use after changes are posted constitutes acceptance.`
				]
			},
			{
				heading: '1. Eligibility',
				body: [
					`By registering, you confirm that you are at least 16 years of age (runners under 18 require a guardian’s consent), that you are medically fit to participate in a running event, and that the information you provide is true and complete. You may not use this website for any unlawful purpose or transmit any malicious code.`
				]
			},
			{
				heading: '2. Registration',
				body: [
					`Registration is confirmed only after successful payment (where applicable) or after a free registration is saved for eligible Narayanpur-district runners. We may refuse, limit or cancel any registration at our discretion. Your bib is personal to you and is non-transferable. You agree to provide accurate information and keep it updated.`
				]
			},
			{
				heading: '3. Fees & changes',
				body: [
					`Registration fees and optional add-ons (such as the event T-shirt) are shown at registration and are subject to change without notice; all fees are governed by our Refund Policy. We may modify, postpone or discontinue any part of the event at any time and shall not be liable for doing so.`
				]
			},
			{
				heading: '4. Participant responsibility & risk',
				body: [
					`Running is a strenuous activity; you participate entirely at your own risk and confirm you are in good health and have trained appropriately. You are responsible for your own safety and for following the instructions of event officials and medical staff, and you consent to receive first aid if required.`
				]
			},
			{
				heading: '5. Image & media rights',
				body: [
					`You grant the organisers the right to use photographs, video and recordings of you taken during event-related activities for promotion, reporting and archival purposes, without compensation.`
				]
			},
			{
				heading: '6. Third-party services & links',
				body: [
					`Payments are processed by Razorpay / HDFC Bank CollectNow, and confirmations are sent through our ticketing partner. These providers have their own terms and privacy policies. We are not responsible for the content or practices of third-party websites linked from our site.`
				]
			},
			{
				heading: '7. Disclaimer & limitation of liability',
				body: [
					`The website and services are provided "as is" without warranties of any kind. To the maximum extent permitted by law, the organisers and their officials, employees, partners and service providers shall not be liable for any injury, loss or damages arising from your participation in the event or use of this website.`
				]
			},
			{
				heading: '8. Governing law',
				body: [
					`These Terms & Conditions are governed by the laws of India and subject to the jurisdiction of the courts of Chhattisgarh.`
				]
			},
			{ heading: '9. Contact', body: [`Questions can be sent to ${EMAIL}.`] }
		]
	},
	hi: {
		title: 'नियम एवं शर्तें',
		lead: 'अबूझमाड़ मैराथन की वेबसाइट पर रजिस्ट्रेशन या उपयोग से पहले कृपया इन शर्तों को ध्यान से पढ़ें।',
		updated: UPDATED_HI,
		sections: [
			{
				heading: 'परिचय',
				body: [
					`यह वेबसाइट नारायणपुर प्रशासन एवं पुलिस, नारायणपुर ("हम", "हमारा") द्वारा अबूझमाड़ मैराथन, छत्तीसगढ़ के लिए संचालित है। इस साइट पर आकर और/या इवेंट के लिए रजिस्टर करके, आप इन नियम एवं शर्तों से — जिनमें गोपनीयता नीति, शिपिंग नीति और रिफंड नीति शामिल हैं — बंधने के लिए सहमत होते हैं।`,
					`यदि आप इन सभी शर्तों से सहमत नहीं हैं तो आप इस वेबसाइट का उपयोग या रजिस्ट्रेशन नहीं कर सकते। हम इन शर्तों के किसी भी भाग को इस पृष्ठ पर बदलाव पोस्ट करके अपडेट कर सकते हैं; बदलाव के बाद आपका निरंतर उपयोग उन्हें स्वीकार करना माना जाएगा।`
				]
			},
			{
				heading: '1. पात्रता',
				body: [
					`रजिस्टर करके आप पुष्टि करते हैं कि आपकी आयु कम से कम 16 वर्ष है (18 वर्ष से कम के धावकों को अभिभावक की सहमति आवश्यक है), आप दौड़ में भाग लेने के लिए चिकित्सकीय रूप से स्वस्थ हैं, और आपके द्वारा दी गई जानकारी सही व पूर्ण है। आप इस वेबसाइट का उपयोग किसी अवैध उद्देश्य के लिए नहीं करेंगे और न ही कोई हानिकारक कोड भेजेंगे।`
				]
			},
			{
				heading: '2. रजिस्ट्रेशन',
				body: [
					`रजिस्ट्रेशन सफल भुगतान के बाद (जहाँ लागू हो) या नारायणपुर ज़िले के पात्र धावकों के लिए मुफ़्त रजिस्ट्रेशन सहेजे जाने पर ही पुष्ट होता है। हम अपने विवेक से किसी भी रजिस्ट्रेशन को अस्वीकार, सीमित या रद्द कर सकते हैं। आपका बिब केवल आपके लिए है और हस्तांतरणीय नहीं है। आप सही जानकारी देने और उसे अद्यतन रखने के लिए सहमत हैं।`
				]
			},
			{
				heading: '3. शुल्क एवं बदलाव',
				body: [
					`रजिस्ट्रेशन शुल्क और वैकल्पिक अतिरिक्त (जैसे इवेंट टी-शर्ट) रजिस्ट्रेशन के समय दिखाए जाते हैं और बिना सूचना बदल सकते हैं; सभी शुल्क हमारी रिफंड नीति के अधीन हैं। हम इवेंट के किसी भी भाग को कभी भी संशोधित, स्थगित या बंद कर सकते हैं और इसके लिए उत्तरदायी नहीं होंगे।`
				]
			},
			{
				heading: '4. प्रतिभागी की ज़िम्मेदारी एवं जोखिम',
				body: [
					`दौड़ना एक कठिन शारीरिक गतिविधि है; आप पूर्णतः अपने जोखिम पर भाग लेते हैं और पुष्टि करते हैं कि आप स्वस्थ हैं और आपने उचित तैयारी की है। अपनी सुरक्षा तथा इवेंट अधिकारियों व चिकित्सा दल के निर्देशों का पालन करना आपकी ज़िम्मेदारी है, और आवश्यकता पड़ने पर आप प्राथमिक उपचार लेने के लिए सहमति देते हैं।`
				]
			},
			{
				heading: '5. छवि एवं मीडिया अधिकार',
				body: [
					`आप आयोजकों को इवेंट-संबंधी गतिविधियों के दौरान ली गई आपकी तस्वीरों, वीडियो व रिकॉर्डिंग का उपयोग प्रचार, रिपोर्टिंग व अभिलेख हेतु बिना किसी मुआवज़े के करने का अधिकार देते हैं।`
				]
			},
			{
				heading: '6. तृतीय-पक्ष सेवाएँ एवं लिंक',
				body: [
					`भुगतान Razorpay / HDFC Bank CollectNow द्वारा संसाधित होते हैं, और पुष्टिकरण हमारे टिकटिंग पार्टनर के माध्यम से भेजे जाते हैं। इन प्रदाताओं की अपनी शर्तें व नीतियाँ हैं। हमारी साइट से जुड़ी तृतीय-पक्ष वेबसाइटों की सामग्री के लिए हम ज़िम्मेदार नहीं हैं।`
				]
			},
			{
				heading: '7. अस्वीकरण एवं दायित्व की सीमा',
				body: [
					`वेबसाइट व सेवाएँ "जैसी हैं" आधार पर, बिना किसी वारंटी के प्रदान की जाती हैं। कानून द्वारा अनुमत अधिकतम सीमा तक, आयोजक तथा उनके अधिकारी, कर्मचारी, भागीदार व सेवा प्रदाता इवेंट में आपकी भागीदारी या इस वेबसाइट के उपयोग से होने वाली किसी भी चोट, हानि या क्षति के लिए उत्तरदायी नहीं होंगे।`
				]
			},
			{
				heading: '8. शासी कानून',
				body: [
					`ये नियम एवं शर्तें भारत के कानूनों द्वारा शासित हैं और छत्तीसगढ़ के न्यायालयों के क्षेत्राधिकार के अधीन हैं।`
				]
			},
			{ heading: '9. संपर्क', body: [`प्रश्नों के लिए ${EMAIL} पर संपर्क करें।`] }
		]
	}
};

export const PRIVACY: BilingualDoc = {
	en: {
		title: 'Privacy Policy',
		lead: 'How AbujhMAD Marathon collects, uses and protects the information you provide when you register.',
		updated: UPDATED_EN,
		sections: [
			{
				heading: 'What we collect',
				body: [
					`When you register we collect the information you give us — name, date of birth, gender, mobile number, email, city/pincode, emergency contact and race category. We also automatically receive limited technical information such as your IP address, browser/device details and a device identifier, to run and secure the service.`
				]
			},
			{
				heading: 'How we use it',
				body: [
					`We use your information to process your registration, confirm your entry, send your bib/ticket and event updates, manage participation and safety, and for reporting. We use it only for the purposes for which you provided it.`
				]
			},
			{
				heading: 'Payments',
				body: [
					`Payments are processed by Razorpay / HDFC Bank CollectNow. We do not store your card details; card data is encrypted under the PCI-DSS standard and used only to complete your transaction.`
				]
			},
			{
				heading: 'Confirmations & ticketing',
				body: [
					`To issue your ticket and send your confirmation (email with PDF ticket, WhatsApp with a check-in QR code), we share the necessary details with our ticketing partner, EventLoop, who use them only to deliver your ticket and check-in.`
				]
			},
			{
				heading: 'Disclosure & security',
				body: [
					`We may disclose your information if required by law or if you violate our Terms. We do not sell your personal information, and we follow industry best practices to protect it. A cookie maintains your session and a device identifier helps prevent duplicate registrations.`
				]
			},
			{
				heading: 'Your choices & contact',
				body: [
					`You may request access, correction or deletion of your information, or withdraw consent, at any time by contacting ${EMAIL}. We may update this policy; changes take effect when posted here.`
				]
			}
		]
	},
	hi: {
		title: 'गोपनीयता नीति',
		lead: 'रजिस्ट्रेशन के समय आपके द्वारा दी गई जानकारी को अबूझमाड़ मैराथन कैसे एकत्र, उपयोग व सुरक्षित करती है।',
		updated: UPDATED_HI,
		sections: [
			{
				heading: 'हम क्या एकत्र करते हैं',
				body: [
					`रजिस्ट्रेशन के समय हम आपकी दी गई जानकारी एकत्र करते हैं — नाम, जन्म तिथि, लिंग, मोबाइल नंबर, ईमेल, शहर/पिनकोड, आपातकालीन संपर्क और दौड़ श्रेणी। सेवा को चलाने व सुरक्षित रखने के लिए हमें आपका IP पता, ब्राउज़र/डिवाइस विवरण और एक डिवाइस पहचानकर्ता जैसी सीमित तकनीकी जानकारी स्वतः प्राप्त होती है।`
				]
			},
			{
				heading: 'हम इसका उपयोग कैसे करते हैं',
				body: [
					`हम आपकी जानकारी का उपयोग आपके रजिस्ट्रेशन को संसाधित करने, प्रवेश की पुष्टि करने, बिब/टिकट व इवेंट अपडेट भेजने, भागीदारी व सुरक्षा के प्रबंधन और रिपोर्टिंग के लिए करते हैं। हम इसका उपयोग केवल उन्हीं उद्देश्यों के लिए करते हैं जिनके लिए आपने दी है।`
				]
			},
			{
				heading: 'भुगतान',
				body: [
					`भुगतान Razorpay / HDFC Bank CollectNow द्वारा संसाधित होते हैं। हम आपके कार्ड विवरण संग्रहीत नहीं करते; कार्ड डेटा PCI-DSS मानक के अंतर्गत एन्क्रिप्ट किया जाता है और केवल आपका लेनदेन पूरा करने के लिए उपयोग होता है।`
				]
			},
			{
				heading: 'पुष्टिकरण एवं टिकटिंग',
				body: [
					`आपका टिकट जारी करने और पुष्टि भेजने (PDF टिकट के साथ ईमेल, चेक-इन QR कोड के साथ WhatsApp) के लिए हम आवश्यक विवरण अपने टिकटिंग पार्टनर EventLoop के साथ साझा करते हैं, जो इसका उपयोग केवल आपका टिकट व चेक-इन देने के लिए करते हैं।`
				]
			},
			{
				heading: 'प्रकटीकरण एवं सुरक्षा',
				body: [
					`कानून द्वारा आवश्यक होने पर या आपके द्वारा हमारी शर्तों का उल्लंघन करने पर हम आपकी जानकारी प्रकट कर सकते हैं। हम आपकी व्यक्तिगत जानकारी नहीं बेचते और इसकी सुरक्षा के लिए सर्वोत्तम प्रथाओं का पालन करते हैं। एक कुकी आपके सत्र को बनाए रखती है और एक डिवाइस पहचानकर्ता दोहरे रजिस्ट्रेशन रोकने में मदद करता है।`
				]
			},
			{
				heading: 'आपके विकल्प एवं संपर्क',
				body: [
					`आप किसी भी समय ${EMAIL} पर संपर्क करके अपनी जानकारी तक पहुँच, सुधार या विलोपन का अनुरोध कर सकते हैं, या सहमति वापस ले सकते हैं। हम इस नीति को अपडेट कर सकते हैं; बदलाव यहाँ पोस्ट होते ही प्रभावी होते हैं।`
				]
			}
		]
	}
};

export const SHIPPING: BilingualDoc = {
	en: {
		title: 'Shipping & Delivery Policy',
		lead: 'The AbujhMAD Marathon does not ship any physical products. Your ticket is delivered digitally and your race kit is collected in person.',
		updated: UPDATED_EN,
		sections: [
			{
				heading: 'No shipping of goods',
				body: [
					`The AbujhMAD Marathon is an event registration — no physical products are sold, shipped or couriered, and there are no shipping or delivery charges of any kind.`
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
					`Your race bib and race kit, including the optional event T-shirt if purchased, are collected in person at the Bib Expo in Narayanpur before race day. They are not posted or couriered. Please bring your registration ID / QR code and a valid photo ID to collect your kit.`
				]
			},
			{ heading: 'Contact', body: [`For any question about kit collection, contact ${EMAIL}.`] }
		]
	},
	hi: {
		title: 'शिपिंग एवं वितरण नीति',
		lead: 'अबूझमाड़ मैराथन कोई भौतिक सामान शिप नहीं करती। आपका टिकट डिजिटल रूप से मिलता है और रेस किट व्यक्तिगत रूप से ली जाती है।',
		updated: UPDATED_HI,
		sections: [
			{
				heading: 'सामान की कोई शिपिंग नहीं',
				body: [
					`अबूझमाड़ मैराथन एक इवेंट रजिस्ट्रेशन है — कोई भौतिक उत्पाद नहीं बेचा, शिप या कूरियर किया जाता, और किसी भी प्रकार का कोई शिपिंग या वितरण शुल्क नहीं है।`
				]
			},
			{
				heading: 'डिजिटल पुष्टिकरण',
				body: [
					`आपका रजिस्ट्रेशन पुष्ट होते ही आपकी पुष्टि डिजिटल रूप से भेजी जाती है — आपके PDF टिकट के साथ एक ईमेल और चेक-इन QR कोड के साथ एक WhatsApp संदेश — आमतौर पर कुछ ही मिनटों में, आपके दिए गए ईमेल व मोबाइल नंबर पर।`
				]
			},
			{
				heading: 'रेस किट व टी-शर्ट संग्रह',
				body: [
					`आपका रेस बिब और रेस किट, यदि खरीदी हो तो वैकल्पिक इवेंट टी-शर्ट सहित, रेस दिवस से पहले नारायणपुर में बिब एक्सपो में व्यक्तिगत रूप से ली जाती है। इन्हें डाक या कूरियर नहीं किया जाता। कृपया किट लेने के लिए अपनी रजिस्ट्रेशन ID / QR कोड और एक वैध फ़ोटो पहचान पत्र साथ लाएँ।`
				]
			},
			{ heading: 'संपर्क', body: [`किट संग्रह से संबंधित किसी प्रश्न के लिए ${EMAIL} पर संपर्क करें।`] }
		]
	}
};

export const REFUND: BilingualDoc = {
	en: {
		title: 'Refund Policy',
		lead: 'All registration fees for the AbujhMAD Marathon are non-refundable.',
		updated: UPDATED_EN,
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
					`If the organisers postpone or reschedule the event, your registration is automatically carried forward to the new date; no cash refund is issued. In the rare event of full cancellation by the organisers, any refund decision is made solely by the organisers and communicated on this website.`
				]
			},
			{
				heading: 'Duplicate or failed payments',
				body: [
					`If you are charged more than once for the same registration due to a technical error, or money is deducted without a confirmed registration, write to ${EMAIL} with your payment details and we will verify and return any genuine duplicate/failed charge.`
				]
			},
			{ heading: 'Contact', body: [`For any payment query, contact ${EMAIL}.`] }
		]
	},
	hi: {
		title: 'रिफंड नीति',
		lead: 'अबूझमाड़ मैराथन के सभी रजिस्ट्रेशन शुल्क वापस नहीं किए जाते।',
		updated: UPDATED_HI,
		sections: [
			{
				heading: 'कोई रिफंड नहीं',
				body: [
					`अबूझमाड़ मैराथन के लिए भुगतान किया गया सभी रजिस्ट्रेशन शुल्क और वैकल्पिक अतिरिक्त शुल्क (जैसे इवेंट टी-शर्ट) वापस नहीं किए जाते और हस्तांतरणीय नहीं हैं। रजिस्ट्रेशन पूरा करके आप इस नीति को स्वीकार करते हैं।`
				]
			},
			{
				heading: 'इसमें शामिल है',
				body: [
					`किसी भी कारण से भाग न ले पाने पर कोई रिफंड नहीं दिया जाएगा — जिसमें चोट, बीमारी, यात्रा समस्या, व्यक्तिगत कारण, रेस दिवस पर अनुपस्थिति, अयोग्यता, या मन बदलना शामिल है। रजिस्ट्रेशन को किसी अन्य व्यक्ति को हस्तांतरित या प्रतिभागी के अनुरोध पर किसी भावी संस्करण में स्थगित नहीं किया जा सकता।`
				]
			},
			{
				heading: 'यदि इवेंट स्थगित या रद्द होता है',
				body: [
					`यदि आयोजक इवेंट को स्थगित या पुनर्निर्धारित करते हैं, तो आपका रजिस्ट्रेशन स्वतः नई तिथि के लिए आगे बढ़ा दिया जाता है; कोई नकद रिफंड नहीं दिया जाता। आयोजकों द्वारा पूर्ण रद्दीकरण की दुर्लभ स्थिति में, कोई भी रिफंड निर्णय केवल आयोजकों द्वारा लिया जाएगा और इस वेबसाइट पर सूचित किया जाएगा।`
				]
			},
			{
				heading: 'दोहरा या असफल भुगतान',
				body: [
					`यदि तकनीकी त्रुटि के कारण एक ही रजिस्ट्रेशन के लिए आपसे एक से अधिक बार शुल्क लिया जाता है, या बिना पुष्ट रजिस्ट्रेशन के पैसे कट जाते हैं, तो अपने भुगतान विवरण के साथ ${EMAIL} पर लिखें; हम जाँच कर किसी भी वास्तविक दोहरे/असफल शुल्क को वापस करेंगे।`
				]
			},
			{ heading: 'संपर्क', body: [`किसी भी भुगतान प्रश्न के लिए ${EMAIL} पर संपर्क करें।`] }
		]
	}
};
