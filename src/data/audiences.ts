// "For families" section — three cards, one per audience.

export interface Audience {
  id: string;
  emoji: string;
  title: string;
  blurb: string;
  /** Accent colour token name from the brand palette. */
  accent: 'coral' | 'sun' | 'sky' | 'mint' | 'lavender';
  /** Checked capability list. */
  points: string[];
}

export const AUDIENCES: Audience[] = [
  {
    id: 'parents',
    emoji: '👩‍👧',
    title: 'For parents',
    blurb: 'The whole week in one glance, and one less thing to hold in your head.',
    accent: 'coral',
    points: [
      "The 5pm dinner panic, gone: tonight's meal is on the planner, and one tap sends the ingredients to the shopping list.",
      "Both grown-ups add events to the same calendar from their phones. No more 'I told you about that on Tuesday'.",
      'Swimming every Thursday? Set it to repeat, and the kids see what to bring before they leave the house.',
      'Bring in the calendars you already use: connect Apple iCloud, or paste a calendar link from Google, Outlook, a school or a club.',
      "Hosting a party? Guests, food, shopping and a running order for the day all live in one place.",
      "Pocket money with a running balance and a tidy log. No more 'where did my fiver go?'",
    ],
  },
  {
    id: 'kids',
    emoji: '🦄',
    title: 'For kids',
    blurb: 'Routines that feel like a game, with a page that belongs to them.',
    accent: 'sun',
    points: [
      'Wake up to a friendly checklist: brush teeth, get dressed, pack the bag. Tick, tick, tick.',
      'Every job done earns a star, with a mini celebration when the whole routine is finished.',
      'Spend stars in a shop the grown-ups set: extra screen time, choose dinner, or pick something from your wishlist.',
      'Tuck stars into a star investment and collect a little bonus when it grows.',
      'A streak bonus for keeping the routine going, morning after morning.',
      'An evening routine on a calm, starry page, then a soft photo screensaver instead of a glowing screen.',
    ],
  },
];
