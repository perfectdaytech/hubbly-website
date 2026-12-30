// ============================================================
// Site-wide constants. Single source of truth for brand facts,
// company/legal details, contact routes and store links.
// Anything marked TODO needs the founder to confirm before launch.
// ============================================================

export const SITE = {
  name: 'Hubbly',
  domain: 'gethubbly.app',
  url: 'https://gethubbly.app',
  tagline: "A happy little home for your family's day",
  /** ~155 char meta description used as the site-wide default. */
  description:
    'Hubbly is the family organiser app for the kitchen tablet and every family phone: routines, calendars, meals, lists, star rewards and more, all in one happy little home.',
  /** Brand heart used in the tagline. */
  heart: '♥',
  launchStatus: 'Coming soon',
} as const;

export const COMPANY = {
  legalName: 'PerfectDay Technologies Ltd',
  shortName: 'PerfectDay Technologies',
  jurisdiction: 'England & Wales',
  governingLaw: 'the laws of England & Wales',
  // UK company — confirmed on the Companies House register.
  registrationNumber: '16952922',
  registeredAddress: '71-75 Shelton Street, Covent Garden, London, WC2H 9JQ, United Kingdom',
  /** Date the current legal documents took effect. */
  legalEffectiveDate: '2026-07-05',
  legalEffectiveDateLabel: '5 July 2026',
} as const;

export const CONTACT = {
  // Help goes to support@ (the address the app uses). Data matters stay on the
  // address the legal pages have always given. TODO(founder): confirm both
  // reach a checked inbox (hubbly-app#48).
  general: 'support@gethubbly.app',
  privacy: 'contact@gethubbly.app',
  support: 'support@gethubbly.app',
  safety: 'contact@gethubbly.app',
} as const;

export const STORES = {
  // Both apps are pre-launch. The store buttons show a "Coming soon" ribbon
  // until each listing is live; flip the matching *Live flag to true on
  // launch day (and confirm the Play Store URL once published).
  android: 'https://play.google.com/store/apps/details?id=com.perfectday.hubbly',
  androidLive: false,
  ios: '#',
  iosLive: false,
} as const;

/** UK regulator details, used in the privacy policy. The Information Commission
 *  took over from the Information Commissioner on 30 September 2026; it is
 *  still called the ICO. */
export const REGULATOR = {
  name: 'Information Commission (ICO)',
  url: 'https://ico.org.uk/make-a-complaint/',
  helpline: '0303 123 1113',
} as const;
