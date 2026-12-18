# Creators.app

Creator login and booking flows, built from the provided Figma design.

## Stack

Next.js (App Router), TypeScript, Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production build: `npm run build` then
`npm start`.

## The journey

1. Landing page (`/`) → **Join as a Creator** or **Sign In**.
2. Login or sign up (`/login`) with email, phone or Google/Apple.
3. Profile setup (`/onboarding/profile`): name, username and photo with crop.
4. Website look (`/onboarding/website`): pick a color and font, with a live
   preview.
5. Bookings intro (`/bookings/intro`) → **Set up bookings**.
6. Availability (`/bookings/availability`): weekly hours, days off and booking
   rules.
7. Bookings (`/bookings`): accept or decline requests, upcoming calls and the
   next call. Home (`/home`) shows the call alerts.

## Demo login

There is no backend. Accounts are mocked and saved in the browser's localStorage.

| Flow | Use |
| --- | --- |
| Existing account | `aanya@example.com` / `Creator@123` |
| New account | any other email, with a strong password |
| Phone | any 10-digit number, code `123456` |

Every designed login state can be opened directly with `/login?view=`:
`email`, `email-filled`, `email-error`, `phone`, `phone-filled`, `password`,
`password-filled`, `password-error`, `create`, `create-filled`, `create-error`,
`reset`, `inbox`, `otp`, `otp-filled`, `otp-error`.

Profile setup works the same way with `/onboarding/profile?view=`:
`empty`, `filled`, `photo`, `photo-large`, `photo-required`, `username-taken`,
`crop`, `upload-failed`.

To see the errors by hand: the usernames `maya`, `mayachen`, `admin`, `creator`
and `creators` are taken, files over 5MB are rejected, and a damaged image shows
"Upload failed".

Bookings:

- `/bookings/intro`: the first-time intro.
- `/bookings`: requests, upcoming calls and the next call. Add `?view=` with
  `simple` (without the top stats), `panel` (request details), `decline` (decline popup), `declined` (refund
  message with Undo), `join` (join window open) or `live` (call started).
- `/home?view=reminder` and `/home?view=live`: the two call notifications.

Availability:

- `/bookings/availability`: first-time setup (from the intro). Add `?view=`
  with `add` (adding hours), `copy` (copy hours), `copy-full` (copy when most
  days already match), `saving` or `saved`.
- `/bookings/availability?mode=manage`: the "Availability & pricing" page
  opened from Bookings. Views: `unavailable` (pick days off), `leave` and
  `switch` (unsaved changes).

Hours, booking rules and days off are kept in the browser after saving.

## Assumptions

- The design covers desktop (1440px) only. Smaller screens adapt the same layout.
- The landing page in the design is a grey placeholder sketch. The home page
  (`/`) keeps its layout (top bar, centred headline, two buttons, one wide
  image) with real text and a real picture, plus a short row of features. The
  sketch itself is kept as designed behind the login popup.
- Google and Apple sign-in are mocked and continue straight to profile setup.
- The design shows a message for large files only. Other file types get a
  matching "isn't supported" message.
- The crop screen uses a neutral sample photo instead of the one in the design.
- The website preview is a picture of the creator's site: it scrolls and follows
  the chosen color and font, but its own buttons do nothing.
- The Bookings screens in the design differ slightly from each other (extra
  cards, a Brands/Fans switch). Each `?view=` link shows the parts drawn in its
  own screen; normal use stays on one consistent page.
- The sidebar also varies between screens in the design (white or grey, fewer
  links). The grey version with all links is used everywhere.
- The design draws Home as a skeleton behind the call alerts, so the alert links
  keep it. A normal visit to `/home` shows a short summary instead.
- Messages, Analytics, Brands & Work, DM Automation, Scheduling Posts, Wallet,
  Learn & Earn and Past calls have no design. They are simple pages with sample
  data, so every link works.
- Setup runs once per account. Signing in again opens Bookings, and `/login`
  skips ahead while signed in. Log out is in the account menu at the bottom of
  the sidebar.
- No emails are sent, so "Check your inbox" has a demo link that opens a small
  "Set a new password" step (not in the design).
- Dashboard pages open with the demo creator for a new visitor. After logging
  out they go to `/login`; `?view=` links always open.
- People in the bookings list show their first letter instead of a photo.
- The Availability screens come in two versions in the design: a plain
  "Availability" page and an "Availability & pricing" page with tabs. The plain
  one is used for first-time setup and the tabbed one when managing from
  Bookings. The Pricing tab has no design, so it shows a simple price list.
- The calendar treats Oct 12, 2026 as today, to match the dates in the design.
- "Remind me in 5 min" brings the call-started alert back after 5 seconds, so
  the flow can be seen without waiting.

## Folders

- `src/app`: one folder per page.
- `src/components`: screens and their parts, grouped by flow (`auth`,
  `onboarding`, `dashboard`, `bookings`, `availability`, `ui`).
- `src/lib`: mock data and browser storage helpers.

## Progress

- [x] Landing page
- [x] Login and registration
- [x] Profile and website setup
- [x] Bookings
- [x] Availability
