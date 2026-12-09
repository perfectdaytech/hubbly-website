// The four moments of the hero's day dial. Hero.astro renders the first one
// into the HTML at build time, and HeroDay's script reads the same list (as
// JSON on the root element) to swap the devices between moments. Names,
// times and jobs are invented sample data, matching the app's sample family.

export type PhaseId = 'morning' | 'afternoon' | 'teatime' | 'bedtime';

export interface DayTask {
  label: string;
  /** Stars the job earns. 0 for list items that earn nothing. */
  stars: number;
  done: boolean;
}

export interface DayRow {
  key: string;
  text: string;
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
  greet: string;
  weather: string;
  title: string;
  /** Index into KIDS of the child the jobs belong to, or -1 for nobody. */
  who: number;
  tasks: DayTask[];
  side: string;
  rows: DayRow[];
  note: string;
}

export interface DayKid {
  name: string;
  avatar: string;
  stars: number;
}

export const KIDS: DayKid[] = [
  { name: 'Lily', avatar: '🦄', stars: 24 },
  { name: 'Max', avatar: '🦖', stars: 18 },
];

const SHORT_DAY = (d: Date) => d.toLocaleDateString('en-GB', { weekday: 'short' });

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

export function buildMoments(d: Date): DayMoment[] {
  const plus = (n: number) => {
    const x = new Date(d);
    x.setDate(x.getDate() + n);
    return SHORT_DAY(x);
  };
  return [
    {
      id: 'morning',
      dial: 'Morning',
      time: '7:42',
      caption: 'Morning: routines and the day ahead',
      greet: 'Good morning, family',
      weather: '14° and sunny',
      title: "Lily's morning routine",
      who: 0,
      tasks: [
        { label: 'Make the bed', stars: 1, done: true },
        { label: 'Brush teeth', stars: 1, done: true },
        { label: 'Get dressed', stars: 1, done: false },
        { label: 'Pack the bag', stars: 1, done: false },
      ],
      side: 'Today',
      rows: [
        { key: '8:40', text: 'School run' },
        { key: '16:30', text: "Lily's swimming" },
        { key: '17:00', text: "Max's football" },
      ],
      note: 'Swimming kit by the door!',
    },
    {
      id: 'afternoon',
      dial: 'School run',
      time: '16:10',
      caption: 'School run: a nudge before you leave',
      greet: 'Good afternoon, family',
      weather: '16° and bright',
      title: 'Shopping list',
      who: -1,
      tasks: [
        { label: 'Milk', stars: 0, done: true },
        { label: 'Bananas', stars: 0, done: false },
        { label: 'Pasta', stars: 0, done: false },
        { label: 'Birthday candles', stars: 0, done: false },
      ],
      side: 'Today',
      rows: [
        { key: '16:15', text: 'Leave for swimming', hot: true },
        { key: '16:30', text: "Lily's swimming" },
        { key: '17:00', text: "Max's football" },
      ],
      note: 'Leave in 5 minutes',
    },
    {
      id: 'teatime',
      dial: 'Teatime',
      time: '17:45',
      caption: 'Teatime: jobs, stars and dinner',
      greet: 'Nearly teatime',
      weather: '13° and clear',
      title: "Max's jobs",
      who: 1,
      tasks: [
        { label: 'Feed the cat', stars: 2, done: true },
        { label: 'Lay the table', stars: 1, done: false },
        { label: 'Read 10 pages', stars: 2, done: false },
        { label: 'Tidy the shoes', stars: 1, done: false },
      ],
      side: 'Dinners this week',
      rows: [
        { key: plus(0), text: 'Fish and chips', hot: true },
        { key: plus(1), text: 'Pasta bake' },
        { key: plus(2), text: 'Curry night' },
      ],
      note: 'Ingredients are on the list',
    },
    {
      id: 'bedtime',
      dial: 'Bedtime',
      time: '19:30',
      caption: 'Bedtime: calm, dark and quiet',
      greet: 'Sleepy time',
      weather: 'Quiet hours on',
      title: "Lily's evening routine",
      who: 0,
      tasks: [
        { label: 'Bath', stars: 1, done: true },
        { label: 'Pyjamas', stars: 1, done: false },
        { label: 'Brush teeth', stars: 1, done: false },
        { label: 'Story', stars: 1, done: false },
      ],
      side: 'Reading tonight',
      rows: [
        { key: 'Book', text: 'The Sleepy Lighthouse' },
        { key: 'Up to', text: 'Chapter 4' },
        { key: '20:00', text: 'Lights out' },
      ],
      note: 'Sweet dreams',
    },
  ];
}
