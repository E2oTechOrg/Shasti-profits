export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type LegalDoc = {
  slug: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

// Shared contact details
const CONTACT_SECTION: LegalSection = {
  heading: 'Contact Us',
  bullets: [
    'Phone / WhatsApp: 95145 99911, 95146 99911',
    'Email: shastiprofits@gmail.com',
    'Address: Shasti Profits, Coimbatore Road, Karur, Tamil Nadu',
  ],
};

export const legalDocs: Record<string, LegalDoc> = {
  'privacy-policy': {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    updated: 'December 2026',
    intro:
      'Shasti Profits respects your privacy. This policy explains what information we collect when you use our website or contact us about our educational programs, how we use it, and the choices you have.',
    sections: [
      {
        heading: 'Information We Collect',
        paragraphs: ['We collect only what you choose to share with us, such as:'],
        bullets: [
          'Your name, mobile number and email address when you use our contact form, call us or message us on WhatsApp.',
          'The contents of your message or enquiry about our courses.',
          'Basic technical data such as browser type, device and pages visited, through standard website logs or analytics tools.',
        ],
      },
      {
        heading: 'How We Use Your Information',
        bullets: [
          'To reply to your enquiries and share course information with you.',
          'To share updates about our educational programs, where you have asked us to.',
          'To improve our website and content.',
          'To meet legal or regulatory obligations.',
        ],
      },
      {
        heading: 'WhatsApp, Advertising and Third-Party Services',
        paragraphs: [
          'Our contact form opens WhatsApp with your message pre-filled. Once you send it, the message is handled under WhatsApp’s own terms and privacy policy. Our address links to Google Maps, which opens in a separate window and is subject to Google’s privacy policy.',
          'We may use analytics and advertising measurement tools (for example, Meta Pixel) and WhatsApp communication tools to understand how people find our website and to respond to enquiries. These providers process data under their own privacy policies. We track course enquiries only, and we do not use your information to make any financial assessment about you.',
        ],
      },
      {
        heading: 'Sharing of Information',
        paragraphs: [
          'We do not sell or rent your personal information. We may share it only with service providers who help us run our website and communications, or when required by law.',
        ],
      },
      {
        heading: 'Data Retention and Security',
        paragraphs: [
          'We keep enquiry details only for as long as needed to respond to you and for our legitimate record-keeping, unless the law requires us to keep them longer, and we delete them when you ask us to (subject to legal requirements). We take reasonable steps to protect your information, but no method of storage or transmission over the internet is completely secure.',
        ],
      },
      {
        heading: 'Your Rights and Deletion Requests',
        paragraphs: [
          'Under applicable Indian data protection law, including the Digital Personal Data Protection Act, 2023, you may ask us to access, correct or delete the personal information we hold about you, or withdraw your consent to its use. To make a request, contact us using the details below. We will respond within a reasonable time.',
        ],
      },
      {
        heading: 'Children',
        paragraphs: [
          'Our content is intended for adults aged 18 and above. We do not knowingly collect information from minors.',
        ],
      },
      {
        heading: 'Changes to This Policy',
        paragraphs: ['We may update this policy from time to time. The latest version will always be available on this page.'],
      },
      CONTACT_SECTION,
    ],
  },

  'terms-of-service': {
    slug: 'terms-of-service',
    title: 'Terms of Service',
    updated: 'December 2026',
    intro:
      'By accessing this website or using our educational programs, you agree to these terms. Please read them carefully.',
    sections: [
      {
        heading: 'About Our Services',
        paragraphs: [
          'Shasti Profits provides educational programs about stock-market concepts, including Equity, Derivative - Futures & Options, technical analysis, price action, institutional methodology and risk management. We provide education only.',
        ],
      },
      {
        heading: 'Eligibility',
        paragraphs: ['You must be at least 18 years old and legally able to enter into a contract to use our services.'],
      },
      {
        heading: 'Educational Purpose Only',
        paragraphs: [
          'All content is for general educational and informational purposes only. It is not investment advice, financial advice, a research recommendation, a trading signal, or a recommendation to buy, sell or hold any security or financial instrument.',
        ],
      },
      {
        heading: 'No Guaranteed Returns',
        paragraphs: [
          'We make no promise or guarantee of profits, returns or future performance. Securities-market investments are subject to market risks.',
        ],
      },
      {
        heading: 'No Professional Relationship',
        paragraphs: [
          'Accessing our website or content does not create an adviser-client or any other professional relationship with Shasti Profits.',
        ],
      },
      {
        heading: 'Enrolment, Payment and Access',
        bullets: [
          'Course details (syllabus, format, duration and fee) are shared with you before you enrol or pay.',
          'Enrolment is confirmed once your payment is received. See our Payment & Refund Policy for payment and refund terms.',
          'Access to a program is personal to you and lasts for the access period communicated at enrolment.',
          'For cancellations, see our Cancellation Policy.',
        ],
      },
      {
        heading: 'Support',
        paragraphs: [
          'For help with enrolment, access or payments, contact us using the details at the end of this page.',
        ],
      },
      {
        heading: 'Your Responsibilities',
        bullets: [
          'Provide accurate information when you contact us.',
          'Use our content for your own personal learning only.',
          'Do not copy, record, resell or distribute our content without written permission.',
          'Do not misuse the website or try to disrupt it.',
          'Make your own financial decisions and take responsibility for them.',
        ],
      },
      {
        heading: 'Intellectual Property',
        paragraphs: [
          'The text, logos, graphics and other material on this website and in our educational content belong to Shasti Profits and may not be reused without permission.',
        ],
      },
      {
        heading: 'Accuracy of Information',
        paragraphs: [
          'We take reasonable care in preparing our content, but we do not warrant that it is complete, accurate or current. Market conditions and related information may change without notice.',
        ],
      },
      {
        heading: 'Limitation of Liability',
        paragraphs: [
          'To the maximum extent permitted by law, Shasti Profits is not liable for any loss or damage, including trading or investment losses, arising from your use of our website or content.',
        ],
      },
      {
        heading: 'Third-Party Links',
        paragraphs: ['Our website may link to third-party sites. We are not responsible for their content or practices.'],
      },
      {
        heading: 'Changes to These Terms',
        paragraphs: ['We may revise these terms at any time. Continued use of our website means you accept the updated terms.'],
      },
      {
        heading: 'Governing Law',
        paragraphs: [
          'These terms are governed by the laws of India. Any dispute is subject to the courts at Karur, Tamil Nadu.',
        ],
      },
      CONTACT_SECTION,
    ],
  },

  disclaimer: {
    slug: 'disclaimer',
    title: 'Educational Disclaimer',
    updated: 'December 2026',
    intro:
      'Shasti Profits provides educational and informational content relating to stock-market concepts, including Equity, Derivative - Futures & Options and financial-market fundamentals. The programs are intended for learning purposes.',
    sections: [
      {
        heading: 'Scope of Our Content',
        paragraphs: [
          'Our educational content covers stock market fundamentals, technical analysis concepts, market trends, Derivative - Futures & Options, and risk management principles.',
        ],
      },
      {
        heading: 'What We Do Not Provide',
        paragraphs: [
          'Shasti Profits does not provide personalised investment advice, stock recommendations, trading signals, buy or sell calls or portfolio-management services. Educational content should not be treated as a recommendation to buy, sell or hold any security or financial instrument.',
        ],
      },
      {
        heading: 'No Guaranteed Returns',
        paragraphs: [
          'No profits, returns or financial outcomes are promised or guaranteed. Financial markets are subject to volatility and uncertainty, and Shasti Profits makes no guarantee of accuracy or future performance from the use of its educational content.',
        ],
      },
      {
        heading: 'Market Risk',
        paragraphs: [
          'Securities-market investments are subject to market risks. Derivative - Futures & Options involve significant financial risk and may result in substantial losses. Learners should understand the risks involved before making any financial decisions.',
        ],
      },
      {
        heading: 'Independent Decisions',
        paragraphs: [
          'Individuals are responsible for their own financial decisions and should consider their financial circumstances, knowledge and risk tolerance before participating in the financial markets.',
        ],
      },
      {
        heading: 'Accuracy of Information',
        paragraphs: [
          'Although reasonable care is taken in preparing educational content, Shasti Profits does not warrant that all information is complete, accurate or current. Market conditions and related information may change without notice.',
        ],
      },
      {
        heading: 'No Professional Relationship',
        paragraphs: [
          'Accessing this website or its content does not, by itself, establish an adviser-client relationship or any other professional relationship with Shasti Profits.',
        ],
      },
      {
        heading: 'Regulatory Status',
        paragraphs: [
          'The educational content provided should not be interpreted as a substitute for services requiring registration under applicable securities laws.',
        ],
      },
      {
        heading: 'Acknowledgement',
        paragraphs: [
          'By accessing this website or using its educational resources, you acknowledge that you understand and accept the risks associated with financial markets.',
          'For educational purposes only. Learn responsibly. Understand the risks before making financial decisions.',
        ],
      },
    ],
  },

  'payment-refund-policy': {
    slug: 'payment-refund-policy',
    title: 'Payment & Refund Policy',
    updated: 'December 2026',
    intro:
      'This policy explains how payments for Shasti Profits educational programs are made and when a refund may be considered.',
    sections: [
      {
        heading: 'Fees and Payments',
        bullets: [
          'The fee for any educational program (including applicable taxes, if any) is shared with you before you enrol or pay.',
          'The accepted payment methods are shared with you when you enrol.',
          'You will receive a confirmation once your payment is received.',
          'Fees are for educational access only. They do not buy investment advice, tips or guaranteed results.',
        ],
      },
      {
        heading: 'When a Refund May Be Considered',
        bullets: [
          'A duplicate or incorrect payment was made.',
          'We cancel a program before it starts.',
          'Any other request made soon after payment and before the program or its content has been accessed will be reviewed on its merits.',
        ],
      },
      {
        heading: 'When a Refund Is Not Available',
        bullets: [
          'Change of mind after the program has started or its content has been accessed.',
          'Dissatisfaction with market outcomes or trading results, since we do not promise or guarantee profits or returns.',
        ],
      },
      {
        heading: 'How to Request a Refund',
        paragraphs: [
          'Message us on WhatsApp or email us with your name, registered mobile number, payment date and amount. Approved refunds are returned to the original payment method within a reasonable time after approval.',
        ],
      },
      CONTACT_SECTION,
    ],
  },

  'cancellation-policy': {
    slug: 'cancellation-policy',
    title: 'Cancellation Policy',
    updated: 'December 2026',
    intro: 'This policy explains how an enrolment can be cancelled by you or by Shasti Profits.',
    sections: [
      {
        heading: 'Cancellation by You',
        paragraphs: [
          'You can request cancellation by messaging us on WhatsApp or emailing us with your name and registered mobile number. Requests made before the program starts are reviewed under our Payment & Refund Policy.',
        ],
      },
      {
        heading: 'Cancellation by Shasti Profits',
        paragraphs: [
          'We may cancel or reschedule a program or session due to low enrolment, trainer unavailability or other unavoidable reasons. In that case you can choose a new date or a refund for the cancelled portion.',
        ],
      },
      {
        heading: 'Termination for Misuse',
        paragraphs: [
          'We may end your access without a refund if our content is copied, recorded, shared or resold, or if our Terms of Service are otherwise breached.',
        ],
      },
      {
        heading: 'Rescheduling',
        paragraphs: ['Where possible, you can move to a later program or session. Please contact us in advance to arrange this.'],
      },
      CONTACT_SECTION,
    ],
  },
};