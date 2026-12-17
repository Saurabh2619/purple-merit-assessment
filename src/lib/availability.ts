/** Weekly hours. Times are minutes from midnight; slots are [start, end). */

export type Slot = [number, number];

export type Day = {
  name: string;
  short: string;
  on: boolean;
  slots: Slot[];
};

export type Week = Day[];

const h = (hours: number, minutes = 0) => hours * 60 + minutes;

export const INITIAL_WEEK: Week = [
  { name: "Monday", short: "Mon", on: true, slots: [[h(10), h(13)], [h(15), h(18)]] },
  { name: "Tuesday", short: "Tue", on: true, slots: [[h(10), h(13)], [h(14), h(18)]] },
  { name: "Wednesday", short: "Wed", on: true, slots: [[h(10), h(18)]] },
  { name: "Thursday", short: "Thu", on: true, slots: [[h(11), h(13)], [h(14), h(18)]] },
  { name: "Friday", short: "Fri", on: true, slots: [[h(10), h(16)]] },
  { name: "Saturday", short: "Sat", on: true, slots: [[h(11), h(14)]] },
  { name: "Sunday", short: "Sun", on: false, slots: [] },
];

const meridiem = (minutes: number) => (minutes < h(12) || minutes === h(24) ? "AM" : "PM");

export function clock(minutes: number, withMeridiem = true) {
  const hours24 = Math.floor(minutes / 60) % 24;
  const hours = hours24 % 12 || 12;
  const mins = String(minutes % 60).padStart(2, "0");
  return withMeridiem ? `${hours}:${mins} ${meridiem(minutes)}` : `${hours}:${mins}`;
}

/** "10:00 AM – 1:00 PM", or "3:00 – 6:00 PM" when both halves share AM/PM. */
export function slotLabel([start, end]: Slot) {
  const same = meridiem(start) === meridiem(end);
  return `${clock(start, !same)} – ${clock(end)}`;
}

export const hoursLabel = (slots: Slot[]) =>
  slots.map((slot) => `${clock(slot[0])} – ${clock(slot[1])}`).join(", ");

/** Every half hour from 6:00 AM to 11:30 PM. */
export const TIMES = Array.from({ length: 36 }, (_, index) => h(6) + index * 30);

export const inUse = (slots: Slot[], minutes: number) =>
  slots.some(([start, end]) => minutes >= start && minutes < end);

export const overlaps = (slots: Slot[], [start, end]: Slot) =>
  slots.some(([a, b]) => start < b && end > a);

export const sameHours = (a: Day, b: Day) =>
  a.on === b.on && JSON.stringify(a.slots) === JSON.stringify(b.slots);

export function listDays(names: string[]) {
  if (names.length < 2) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

export const sortSlots = (slots: Slot[]) =>
  [...slots].sort((a, b) => a[0] - b[0]);

export const RULES = {
  gap: { label: "Break between calls", options: ["None", "5 min", "10 min", "15 min", "30 min"], value: "15 min" },
  notice: { label: "Notice before a booking", options: ["2 hours", "12 hours", "24 hours", "48 hours"], value: "24 hours" },
  window: { label: "Book up to", options: ["7 days ahead", "14 days ahead", "30 days ahead", "60 days ahead"], value: "30 days ahead" },
};

export type RuleKey = keyof typeof RULES;
export type Rules = Record<RuleKey, string>;

export const DEFAULT_RULES: Rules = {
  gap: RULES.gap.value,
  notice: RULES.notice.value,
  window: RULES.window.value,
};

export type Away = { id: string; month: string; from: number; to: number; note: string };

export const INITIAL_AWAY: Away[] = [
  { id: "travel", month: "Oct", from: 15, to: 18, note: "Travelling" },
];

/** Calls already booked in October 2026, used to warn about clashes. */
export const BOOKED = [
  { day: 21, who: "Ananya Rao", when: "Wed, Oct 21 · 6:00 PM · Voice" },
  { day: 22, who: "Mamaearth", when: "Thu, Oct 22 · 2:00 PM · Video" },
];
