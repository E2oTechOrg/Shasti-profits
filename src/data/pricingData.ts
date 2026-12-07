export interface PricingPlan {
  name: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  buttonText: string;
}

export const pricingPlans: PricingPlan[] = [
  {
    name: 'Market Foundations',
    description: 'For beginners who want to understand how the Indian stock market works.',
    features: [
      'How the stock market works',
      'Equities, indices and market participants',
      'Basic market terminology',
      'Introduction to risk awareness',
    ],
    buttonText: 'Get Course Details',
  },
  {
    name: 'Technical Analysis',
    description: 'Learn how charts, price action and market structure are studied.',
    features: [
      'Charts and price patterns',
      'Technical indicators',
      'Support and resistance concepts',
      'Volume and institutional methodology concepts',
      'Market trends and price action',
    ],
    highlighted: true,
    buttonText: 'Get Course Details',
  },
  {
    name: 'Futures & Options',
    description: 'Understand Derivative - Futures & Options concepts along with risk management principles.',
    features: [
      'Futures and options fundamentals',
      'Call and put options, strike price',
      'Option premiums, expiry and time decay',
      'Institutional methodology concepts in Derivative - Futures & Options',
      'Position sizing and risk-reward',
      'Capital preservation principles',
    ],
    buttonText: 'Get Course Details',
  },
];