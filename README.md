# Creators.app

Creator login and booking flows, built from the provided Figma design.

## Stack

Next.js (App Router), TypeScript, Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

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

## Assumptions

- The design covers desktop (1440px) only. Smaller screens adapt the same layout.
- Google and Apple sign-in are mocked and continue straight to profile setup.

- The design shows a message for large files only. Other file types get a
  matching "isn't supported" message.
- The crop screen uses a neutral sample photo instead of the one in the design.
- The website preview is a picture of the creator's site: it scrolls and follows
  the chosen color and font, but its own buttons do nothing.

## Progress

- [x] Landing page
- [x] Login and registration
- [x] Profile and website setup
- [ ] Bookings
- [ ] Availability
