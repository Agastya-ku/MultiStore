export interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  tagline: string;
  monthlyPrice: number;
  annualPriceMonthly: number;
  isPopular?: boolean;
  ctaText: string;
  features: string[];
  highlightColor: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free-trial',
    name: 'Free / Trial',
    badge: 'Zero Risk Launch',
    tagline: 'First 50 orders completely free. Experience the digital counter with zero upfront fee.',
    monthlyPrice: 0,
    annualPriceMonthly: 0,
    ctaText: 'Start Free Trial',
    features: [
      'Digital storefront & web link',
      'High-resolution printable shop QR code',
      'Full product catalog (up to 50 items)',
      'Basic order management counter',
      'Instant price & stock toggle',
      'Standard customer pickup codes',
      'No credit card required'
    ],
    highlightColor: 'border-slate-200 hover:border-emerald-500/50'
  },
  {
    id: 'shop-monthly',
    name: 'Shop Plan',
    badge: 'Most Popular',
    tagline: 'Everything local stores need to build loyal repeat neighborhood customers.',
    monthlyPrice: 299,
    annualPriceMonthly: 239,
    isPopular: true,
    ctaText: 'Get Started with Shop',
    features: [
      'Everything in Free Plan',
      'Unlimited incoming orders',
      'Complete customer order history',
      '1-Tap Repeat order enablement',
      'Daily & weekly sales analytics',
      'Customer favorite store tags',
      'Custom store banner & category tags',
      'Priority WhatsApp merchant support'
    ],
    highlightColor: 'border-emerald-600 ring-2 ring-emerald-600/20 shadow-xl shadow-emerald-900/5'
  },
  {
    id: 'pro-monthly',
    name: 'Pro OS',
    badge: 'For Busy Stores',
    tagline: 'Advanced operating system with multi-counter staff, insights, and WhatsApp automation.',
    monthlyPrice: 599,
    annualPriceMonthly: 479,
    ctaText: 'Upgrade to Pro OS',
    features: [
      'Everything in Shop Plan',
      'Multi-staff access & role permissions',
      'Smart inventory reorder alerts',
      'Deep neighborhood customer insights',
      'Automated WhatsApp order ready alerts',
      'Local promotional broadcast tools',
      'Custom acrylic counter standee kit sent to store',
      'Dedicated account manager'
    ],
    highlightColor: 'border-slate-300 hover:border-emerald-600'
  }
];
