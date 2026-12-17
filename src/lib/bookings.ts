/** Sample bookings data. There is no backend; everything is in memory. */

export type CallKind = "Video" | "Voice";

export type CallRequest = {
  id: string;
  name: string;
  firstName: string;
  pronoun: "her" | "his";
  handle: string;
  note: string;
  fanSince: string;
  tag: string;
  kind: CallKind;
  minutes: number;
  price: number;
  day: string;
  time: string;
  respondIn: string;
  conflict?: boolean;
  message: string;
  fullMessage: string;
};

export type UpcomingCall = {
  id: string;
  name: string;
  dayLabel: string;
  date: number;
  time: string;
  kind: CallKind;
  minutes: number;
  price: number;
  today?: boolean;
};

export const REQUESTS: CallRequest[] = [
  {
    id: "priya",
    name: "Priya Sharma",
    firstName: "Priya",
    pronoun: "her",
    handle: "@priya.wellness",
    note: "First-time booking",
    fanSince: "Fan since Aug 2026",
    tag: "First-time booking",
    kind: "Video",
    minutes: 30,
    price: 1500,
    day: "Thu, Oct 8",
    time: "4:00 – 4:30 PM",
    respondIn: "22h",
    conflict: true,
    message: "Excited to chat about my wellness routine — first time booking!",
    fullMessage:
      "Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.",
  },
  {
    id: "rohan",
    name: "Rohan Mehta",
    firstName: "Rohan",
    pronoun: "his",
    handle: "@rohan.lifts",
    note: "Booked 2 calls before",
    fanSince: "Fan since Mar 2026",
    tag: "Returning fan",
    kind: "Voice",
    minutes: 15,
    price: 800,
    day: "Fri, Oct 9",
    time: "11:00 – 11:15 AM",
    respondIn: "40h",
    message: "Quick fitness Q&A, following up on your last reel.",
    fullMessage:
      "Quick fitness Q&A, following up on your last reel. I want to check my squat form before my next program.",
  },
];

export const UPCOMING: UpcomingCall[] = [
  {
    id: "kabir",
    name: "Kabir Singh",
    dayLabel: "Today",
    date: 5,
    time: "4:00 – 4:30 PM",
    kind: "Video",
    minutes: 30,
    price: 1500,
    today: true,
  },
  {
    id: "ananya",
    name: "Ananya Rao",
    dayLabel: "Wed",
    date: 7,
    time: "6:00 – 6:15 PM",
    kind: "Voice",
    minutes: 15,
    price: 800,
  },
  {
    id: "meera",
    name: "Meera Iyer",
    dayLabel: "Sat",
    date: 10,
    time: "12:00 – 12:30 PM",
    kind: "Video",
    minutes: 30,
    price: 1500,
  },
];

export const rupees = (value: number) => `₹${value.toLocaleString("en-IN")}`;

export const DECLINE_REASONS = [
  "I’m not available then",
  "Not something I offer",
  "Fully booked this week",
  "Other",
];
