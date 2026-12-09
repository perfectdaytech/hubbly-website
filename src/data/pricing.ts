// ============================================================
// Pricing - subscription model (switched 2026-06-15). One
// subscription covers the whole household on every device.
// Founders rate for the first 100 households. No packs or extras
// are sold at launch, so none are mentioned here.
// Keep in lockstep with the app repo's docs/PRICING.md.
// ============================================================

export interface PricingPlan {
  id: string;
  name: string;
  /** Small line above the price, e.g. "Free for 30 days, then". */
  trialLabel?: string;
  /** Big price string. */
  price: string;
  /** Period suffix next to the price. */
  period: string;
  /** Founders-rate line shown just under the price. */
  priceNote?: string;
  /** One-line positioning. */
  tagline: string;
  /** Bulleted inclusions. */
  features: string[];
  cta: string;
  /** Corner badge text. */
  badge?: string;
  /** Small print under the CTA. */
  note?: string;
  /** Sparkle line about ways to extend the free trial. */
  trialBonus?: string;
}

export const PRICING_NOTE =
  'Prices are in GBP and include VAT. Launching first in the UK; other countries will follow. One subscription covers every family feature.';

export const FOUNDERS_LINE =
  'Founding families (the first 100 households) pay £2.99/month or £29.99/year and keep that rate for as long as they stay subscribed.';

export const MONTHLY_PLAN: PricingPlan = {
  id: 'monthly',
  name: 'Monthly',
  trialLabel: 'Free for 30 days, then',
  price: '£4.99',
  period: '/month',
  tagline: 'Every feature, for the whole household.',
  features: [
    'Every family feature, no paywalls inside',
    'The kitchen tablet and everyone\'s phones (5 devices included)',
    'Works offline, syncs in real time',
    'Cancel anytime. Your data stays safe until you delete it.',
  ],
  cta: 'Start your free trial',
  note: 'No card to start the trial. Cancel anytime in your app store.',
  trialBonus:
    'Invite friends or connect your calendar during the trial to extend it for free.',
};

export const ANNUAL_PLAN: PricingPlan = {
  id: 'annual',
  name: 'Annual',
  trialLabel: 'Free for 30 days, then',
  price: '£44.99',
  period: '/year',
  badge: 'Best value',
  tagline: 'The same Hubbly, two months cheaper.',
  features: [
    'Everything in Monthly',
    'Works out at about £3.75 a month',
    'One payment covers the whole year',
    'Cancel anytime. Your data stays safe until you delete it.',
  ],
  cta: 'Start your free trial',
  note: 'No card to start the trial. Cancel anytime in your app store.',
  trialBonus:
    'Invite friends or connect your calendar during the trial to extend it for free.',
};
