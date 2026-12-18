/** Sample content for the dashboard pages that have no screen in the design. */

export type SectionRow = {
  title: string;
  detail: string;
  value?: string;
  /** Opens under the row. */
  more?: string;
  /** 0–100, drawn as a bar. */
  share?: number;
  /** Shows an on/off switch with this starting value. */
  toggle?: boolean;
};

export type Section = {
  label: string;
  title: string;
  intro: string;
  stats: { label: string; value: string; note: string }[];
  listTitle: string;
  rows: SectionRow[];
};

export const SECTIONS = {
  messages: {
    label: "Messages",
    title: "Messages",
    intro: "Notes from fans and brands about their calls.",
    stats: [
      { label: "Unread", value: "2", note: "Both from fans" },
      { label: "This week", value: "14", note: "+3 from last week" },
      { label: "Reply time", value: "2h", note: "On average" },
    ],
    listTitle: "Inbox",
    rows: [
      {
        title: "Priya Sharma",
        detail: "Video · 30 min · Thu, Oct 8",
        value: "22m",
        more: "“Excited to chat about my wellness routine — first time booking!”",
      },
      {
        title: "Rohan Mehta",
        detail: "Voice · 15 min · Fri, Oct 9",
        value: "3h",
        more: "“Quick fitness Q&A, following up on your last reel.”",
      },
      {
        title: "Lenskart",
        detail: "Brand collab",
        value: "1d",
        more: "“We’d love to talk about a reel for our new frames. Budget and dates are with your AI agent.”",
      },
    ],
  },
  analytics: {
    label: "Analytics",
    title: "Analytics",
    intro: "How people find your page and what they book.",
    stats: [
      { label: "Page visits", value: "1,284", note: "+12% from last week" },
      { label: "Booking rate", value: "3.4%", note: "44 of 1,284 visits" },
      { label: "Repeat fans", value: "38%", note: "+5% from last month" },
    ],
    listTitle: "Where visits come from",
    rows: [
      { title: "Instagram", detail: "Bio link and stories", value: "58%", share: 58 },
      { title: "YouTube", detail: "Video descriptions", value: "24%", share: 24 },
      { title: "Direct", detail: "Typed or shared link", value: "12%", share: 12 },
      { title: "Other", detail: "Search and email", value: "6%", share: 6 },
    ],
  },
  brands: {
    label: "Brands & Work",
    title: "Brands & Work",
    intro: "Collab requests and what your AI agent found out.",
    stats: [
      { label: "New requests", value: "3", note: "Waiting for you" },
      { label: "In progress", value: "1", note: "Due Oct 22" },
      { label: "Agent calls", value: "2", note: "This week" },
    ],
    listTitle: "Brand requests",
    rows: [
      {
        title: "Zomato",
        detail: "1 reel · October",
        value: "₹45,000",
        more: "Agent summary: one 30-second reel about a late-night order. Two rounds of edits. They need it by Oct 25.",
      },
      {
        title: "Lenskart",
        detail: "1 reel + 2 stories · November",
        value: "₹60,000",
        more: "Agent summary: a try-on reel for new frames. They send the product and want usage rights for 3 months.",
      },
      {
        title: "Mamaearth",
        detail: "Product review · October",
        value: "₹30,000",
        more: "Agent summary: an honest review after two weeks of use. A call is booked for Thu, Oct 22 at 2:00 PM.",
      },
    ],
  },
  automation: {
    label: "DM Automation",
    title: "DM Automation",
    intro: "Automatic replies that send people to your booking link.",
    stats: [
      { label: "Replies sent", value: "312", note: "This month" },
      { label: "Link opens", value: "96", note: "31% of replies" },
      { label: "Calls booked", value: "11", note: "From DMs" },
    ],
    listTitle: "Automations",
    rows: [
      { title: "Comment “CALL”", detail: "Sends your booking link", toggle: true },
      { title: "New follower", detail: "Sends a short welcome", toggle: true },
      { title: "Story reply", detail: "Shares your next open time", toggle: false },
    ],
  },
  posts: {
    label: "Scheduling Posts",
    title: "Scheduling Posts",
    intro: "Posts that are planned for the next few days.",
    stats: [
      { label: "Scheduled", value: "3", note: "Next: Tue, Oct 13" },
      { label: "Drafts", value: "2", note: "Not scheduled yet" },
      { label: "Published", value: "18", note: "This month" },
    ],
    listTitle: "Scheduled",
    rows: [
      { title: "Morning stretch routine", detail: "Instagram reel", value: "Tue, 8:00 AM" },
      { title: "Book a 1:1 with me", detail: "Instagram story", value: "Wed, 6:00 PM" },
      { title: "Q&A from last week’s calls", detail: "YouTube short", value: "Fri, 7:30 PM" },
    ],
  },
  wallet: {
    label: "Wallet & Earnings",
    title: "Wallet & Earnings",
    intro: "What you earned from calls and when it is paid out.",
    stats: [
      { label: "Earned in Oct", value: "₹24,300", note: "+18% vs September" },
      { label: "Held", value: "₹2,300", note: "Until you accept" },
      { label: "Next payout", value: "₹12,600", note: "Fri, Oct 16" },
    ],
    listTitle: "Recent payments",
    rows: [
      { title: "Kabir Singh", detail: "Video · 30 min", value: "+₹1,500" },
      { title: "Ananya Rao", detail: "Voice · 15 min", value: "+₹800" },
      { title: "Meera Iyer", detail: "Video · 30 min", value: "+₹1,500" },
      { title: "Payout to bank", detail: "Fri, Oct 9", value: "−₹11,700" },
    ],
  },
  learn: {
    label: "Learn & Earn",
    title: "Learn & Earn",
    intro: "Short guides to help you get more bookings.",
    stats: [
      { label: "Guides", value: "4", note: "About 12 min in total" },
      { label: "Finished", value: "0", note: "Open one to start" },
      { label: "Reward", value: "₹500", note: "After all four" },
    ],
    listTitle: "Guides",
    rows: [
      {
        title: "Price your first call",
        detail: "3 min read",
        more: "Start with one short call and one long call. Raise the price once your week fills up two weeks in a row.",
      },
      {
        title: "Put the link where people look",
        detail: "2 min read",
        more: "Add it to your bio first, then pin a story that shows what happens in a call.",
      },
      {
        title: "Say no without losing a fan",
        detail: "3 min read",
        more: "Give a short reason and leave the booking link on, so they can pick another time.",
      },
      {
        title: "Prepare for a brand call",
        detail: "4 min read",
        more: "Read the agent summary, know your lowest price, and ask who approves the final edit.",
      },
    ],
  },
  past: {
    label: "Bookings",
    title: "Past calls",
    intro: "Calls you finished recently.",
    stats: [
      { label: "Finished", value: "16", note: "This month" },
      { label: "Talk time", value: "6h 15m", note: "This month" },
      { label: "Earned", value: "₹24,300", note: "+18% vs September" },
    ],
    listTitle: "Recent calls",
    rows: [
      { title: "Rohan Mehta", detail: "Voice · 15 min · Fri, Oct 2", value: "₹800" },
      { title: "Isha Verma", detail: "Video · 30 min · Thu, Oct 1", value: "₹1,500" },
      { title: "Arjun Nair", detail: "Video · 30 min · Tue, Sep 29", value: "₹1,500" },
    ],
  },
} satisfies Record<string, Section>;

export type SectionKey = keyof typeof SECTIONS;
