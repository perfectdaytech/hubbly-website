// The four moments of the hero's day dial. Hero.astro renders the first one
// into the HTML at build time, and HeroDay's script reads the same list (as
// JSON on the root element) to swap the devices between moments. Names,
// times and jobs are invented sample data, matching the app's sample family.

export type PhaseId = 'morning' | 'afternoon' | 'teatime' | 'bedtime';

export interface DayTask {
  label: string;
  /** Shown big on the phone's picture tiles, as the app does. */
  emoji: string;
  /** Stars the job earns. 0 for list items that earn nothing. */
  stars: number;
  done: boolean;
}

/** A row of the tablet's "Today's plan" card. */
export interface DayRow {
  time: string;
  text: string;
  /** Index into KIDS, or -1 for the whole family. */
  who: number;
  /** Highlighted row: the thing that needs doing now. */
  hot?: boolean;
}

export interface DayMoment {
  id: PhaseId;
  /** Short label on the dial. */
  dial: string;
  time: string;
  /** Line above the dial that says what this moment shows. */
  caption: string;
  /** Line under the devices: says what can be ticked, and where. */
  hint: string;
  greet: string;
  /** The tablet's weather pill: an emoji, the temperature and the sky. */
  wx: string;
  temp: string;
  sky: string;
  /** What the phone is showing, for the live region. */
  title: string;
  /** Index into KIDS of the child the jobs belong to, or -1 for nobody. */
  who: number;
  tasks: DayTask[];
  planTitle: string;
  rows: DayRow[];
  /** The post-it on the tablet, and who stuck it there. */
  note: string;
  noteBy: string;
}

export interface DayKid {
  name: string;
  avatar: string;
  /** The member colour: card edge, progress bar and done tiles. */
  color: string;
  stars: number;
}

export const KIDS: DayKid[] = [
  { name: 'Lily', avatar: '🦄', color: '#FF6B6B', stars: 24 },
  { name: 'Max', avatar: '🦖', color: '#7FC8E4', stars: 18 },
];

/** Plan rows that belong to the whole family. */
export const FAMILY = { avatar: '🏠', color: '#88D9C0' };

/** The moments whose jobs fill the tablet's two routine cards. */
export const MORNING = 0;
export const EVENING = 3;
/** The moment whose list is pinned on the tablet's Home. */
export const SHOPPING = 1;

/** A school day, so the school run and the clubs make sense on screen. */
export function demoDate(now = new Date()): Date {
  const d = new Date(now);
  const day = d.getDay();
  if (day === 6) d.setDate(d.getDate() + 2);
  if (day === 0) d.setDate(d.getDate() + 1);
  return d;
}

export function dateLine(d: Date): string {
  return `${d.toLocaleDateString('en-GB', { weekday: 'long' })} ${d.getDate()} ${d.toLocaleDateString('en-GB', { month: 'long' })}`;
}

const PHONE_HINT = 'Tick one on the phone and watch the kitchen tablet.';

export function buildMoments(): DayMoment[] {
  return [
    {
      id: 'morning',
      dial: 'Morning',
      time: '7:42',
      caption: 'Morning: routines and the day ahead',
      hint: PHONE_HINT,
      greet: 'Good morning, family',
      wx: '☀️',
      temp: '14°',
      sky: 'Sunny',
      title: "Lily's morning routine",
      who: 0,
      tasks: [
        { label: 'Make the bed', emoji: '🛏️', stars: 1, done: true },
        { label: 'Brush teeth', emoji: '🦷', stars: 1, done: true },
        { label: 'Get dressed', emoji: '👕', stars: 1, done: false },
        { label: 'Pack the bag', emoji: '🎒', stars: 1, done: false },
      ],
      planTitle: "Today's plan",
      rows: [
        { time: '8:40', text: 'School run', who: -1 },
        { time: '16:30', text: "Lily's swimming", who: 0 },
        { time: '17:00', text: "Max's football", who: 1 },
      ],
      note: 'Swimming kit by the door!',
      noteBy: '👩 Mum',
    },
    {
      id: 'afternoon',
      dial: 'School run',
      time: '16:10',
      caption: 'School run: a nudge before you leave',
      hint: 'Tick one on either screen. They stay in step.',
      greet: 'Good afternoon, family',
      wx: '🌤️',
      temp: '16°',
      sky: 'Bright',
      title: 'the shopping list',
      who: -1,
      tasks: [
        { label: 'Milk', emoji: '🥛', stars: 0, done: true },
        { label: 'Bananas', emoji: '🍌', stars: 0, done: false },
        { label: 'Pasta', emoji: '🍝', stars: 0, done: false },
        { label: 'Birthday candles', emoji: '🕯️', stars: 0, done: false },
      ],
      planTitle: "Today's plan",
      rows: [
        { time: '16:15', text: 'Leave for swimming', who: 0, hot: true },
        { time: '16:30', text: "Lily's swimming", who: 0 },
        { time: '17:00', text: "Max's football", who: 1 },
      ],
      note: 'Leave in 5 minutes',
      noteBy: '👨 Dad',
    },
    {
      id: 'teatime',
      dial: 'Teatime',
      time: '17:45',
      caption: 'Teatime: jobs, stars and dinner',
      hint: PHONE_HINT,
      greet: 'Good evening, family',
      wx: '🌥️',
      temp: '13°',
      sky: 'Clear',
      title: "Max's jobs",
      who: 1,
      tasks: [
        { label: 'Feed the cat', emoji: '🐱', stars: 2, done: true },
        { label: 'Lay the table', emoji: '🍽️', stars: 1, done: false },
        { label: 'Read 10 pages', emoji: '📖', stars: 2, done: false },
        { label: 'Tidy the shoes', emoji: '👟', stars: 1, done: false },
      ],
      planTitle: "Today's plan",
      rows: [
        { time: '18:00', text: 'Fish and chips', who: -1, hot: true },
        { time: '19:00', text: "Lily's bath", who: 0 },
        { time: '19:30', text: 'Bedtime story', who: 1 },
      ],
      note: 'Ingredients are on the list',
      noteBy: '👨 Dad',
    },
    {
      id: 'bedtime',
      dial: 'Bedtime',
      time: '19:30',
      caption: 'Bedtime: calm, dark and quiet',
      hint: PHONE_HINT,
      greet: 'Good evening, family',
      wx: '🌙',
      temp: '9°',
      sky: 'Clear',
      title: "Lily's evening routine",
      who: 0,
      tasks: [
        { label: 'Bath', emoji: '🛁', stars: 1, done: true },
        { label: 'Pyjamas', emoji: '👚', stars: 1, done: false },
        { label: 'Brush teeth', emoji: '🦷', stars: 1, done: false },
        { label: 'Story', emoji: '📚', stars: 1, done: false },
      ],
      planTitle: "Tomorrow's plan",
      rows: [
        { time: '8:40', text: 'School run', who: -1 },
        { time: '16:00', text: 'Dentist for Max', who: 1 },
        { time: '16:30', text: "Lily's swimming", who: 0 },
      ],
      note: 'Sweet dreams',
      noteBy: '👩 Mum',
    },
  ];
}

// ---- the numbers both screens show ------------------------------------------
// One set of words, used by the build for the first paint and by the script
// for every tick after it, so the two cannot drift.

export type Readout =
  | 'big'
  | 'earn'
  | 'sum'
  | 'stars'
  | 'kidbig'
  | 'frac'
  | 'toget'
  | 'listsum';

export function tally(m: DayMoment) {
  const n = m.tasks.length;
  const done = m.tasks.filter((t) => t.done).length;
  const stars = m.tasks.reduce((s, t) => s + t.stars, 0);
  const earned = m.tasks.reduce((s, t) => s + (t.done ? t.stars : 0), 0);
  return { n, done, stars, earned, all: n > 0 && done === n, pct: n ? (done / n) * 100 : 0 };
}

export function readout(kind: Readout, m: DayMoment): string {
  const { n, done, stars, earned, all } = tally(m);
  const left = stars - earned;
  const when = m.id === 'bedtime' ? 'this evening' : 'this morning';
  switch (kind) {
    case 'big':
      return all ? 'All done! 🌟' : `${done} of ${n} done`;
    case 'earn':
      return left ? `${left} star${left > 1 ? 's' : ''} to earn ${when}` : `Every star earned ${when}`;
    case 'sum':
      return all ? 'All done! 🌟' : `${done} of ${n} tasks done`;
    case 'stars':
      return `${earned} / ${stars}`;
    case 'kidbig':
      return all ? 'All done! 🎉' : `${done} of ${n} done!`;
    case 'frac':
      return `${done}/${n}`;
    case 'toget':
      return all ? 'All got!' : `${n - done} to get`;
    case 'listsum':
      return `${n - done} to get · ${done} done`;
  }
}

/** A child's jobs across the whole day, for their People card. */
export function kidTally(moments: DayMoment[], kid: number) {
  const jobs = moments.filter((m) => m.who === kid).flatMap((m) => m.tasks);
  const done = jobs.filter((t) => t.done).length;
  return { n: jobs.length, done, pct: jobs.length ? (done / jobs.length) * 100 : 0 };
}

/** Today's meals on the tablet at teatime. */
export const MEALS = [
  { emoji: '🥞', name: 'Pancakes' },
  { emoji: '🐟', name: 'Fish and chips' },
];

/** The post-its that stay up all day, beside the moment's own one. */
export const NOTES = [
  { text: 'Dentist on Thursday', by: '👨 Dad' },
  { text: 'Bins out tonight', by: '👩 Mum' },
];
