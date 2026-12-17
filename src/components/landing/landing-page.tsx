import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  CalendarCheckIcon,
  CheckIcon,
  GlobeIcon,
  HandshakeIcon,
  LockKeyIcon,
  PaletteIcon,
  SparkleIcon,
  StarIcon,
  VideoCameraIcon,
} from "@phosphor-icons/react/dist/ssr";

const NAV = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "For brands", href: "#brands" },
  { label: "FAQ", href: "#faq" },
];

const FEATURES = [
  {
    icon: GlobeIcon,
    title: "Your own website",
    body: "Pick a color and a font, and your page is live at creators.app/you. Change the look any time.",
  },
  {
    icon: VideoCameraIcon,
    title: "Paid 1:1 calls",
    body: "Fans book video or voice calls with you. You see every request first and approve the ones you want.",
  },
  {
    icon: CalendarCheckIcon,
    title: "Hours on your terms",
    body: "Set weekly hours, copy them across days, block days off. Booked calls never move without you.",
  },
  {
    icon: HandshakeIcon,
    title: "Brand deals in one place",
    body: "Brands book a call to talk collabs. Budget, timeline and brief arrive before you say yes.",
  },
  {
    icon: SparkleIcon,
    title: "An AI agent for brands",
    body: "Your agent talks in your voice, asks the right questions and sends you a short summary.",
  },
  {
    icon: LockKeyIcon,
    title: "Payments held safely",
    body: "Money is held until you accept. If you decline, the fan is refunded automatically.",
  },
];

const STEPS = [
  {
    title: "Claim your username",
    body: "Sign up with email, phone, Google or Apple. Add your name and a photo.",
  },
  {
    title: "Set your hours and prices",
    body: "Choose when people can book you and what each call costs — on one page.",
  },
  {
    title: "Share your link",
    body: "Put it in your bio. Requests come in, you accept, and you get paid.",
  },
];

const FAQ = [
  {
    q: "Do I need a website already?",
    a: "No. Creators.app builds one for you from your name, photo and the look you pick.",
  },
  {
    q: "What if I can’t take a call?",
    a: "Decline it in one click. The fan gets their money back and your booking link to pick another time.",
  },
  {
    q: "Can I take time off?",
    a: "Yes. Add unavailable days and no one can book you then. Calls already booked stay as they are.",
  },
];

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span className="size-6 rounded-[6px] bg-ink" aria-hidden />
      <span className="text-base font-semibold text-ink">Creators.app</span>
    </Link>
  );
}

function HeroArt() {
  return (
    <div className="relative mx-auto w-full max-w-[520px] lg:mx-0" aria-hidden>
      <div className="overflow-hidden rounded-3xl border border-border-default bg-white shadow-[0_24px_60px_rgb(24_23_29/0.12)]">
        <div className="flex h-9 items-center gap-1.5 border-b border-border-default px-4">
          <span className="size-2 rounded-full bg-[#e2e0e6]" />
          <span className="size-2 rounded-full bg-[#e2e0e6]" />
          <span className="size-2 rounded-full bg-[#e2e0e6]" />
          <span className="mx-auto rounded-full bg-[#f5f6f9] px-3 py-0.5 text-[11px] text-text-tertiary">
            creators.app/maya
          </span>
        </div>
        <div className="relative h-[230px] sm:h-[280px]">
          <Image
            src="/images/hero.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 520px, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex items-center gap-3 px-5 pt-4 pb-5">
          <Image
            src="/images/maya.jpg"
            alt=""
            width={48}
            height={48}
            className="size-12 rounded-full border-2 border-brand object-cover"
          />
          <div className="flex-1">
            <p className="text-[15px] font-semibold text-ink">Maya Chen</p>
            <p className="text-xs text-text-tertiary">
              Yoga & wellness · 82K followers
            </p>
          </div>
          <span className="rounded-full bg-brand px-3.5 py-1.5 text-xs font-semibold text-white">
            Book a call
          </span>
        </div>
      </div>

      <div className="absolute -bottom-[118px] -left-2 w-[272px] rotate-[-3deg] rounded-2xl border border-border-default bg-white p-4 shadow-[0_16px_40px_rgb(24_23_29/0.16)] sm:-left-10">
        <div className="flex items-center gap-2.5">
          <span className="flex size-7 items-center justify-center rounded-full bg-[#f5f6f9] text-[11px] font-medium text-ink">
            P
          </span>
          <span className="flex flex-1 flex-col">
            <span className="text-[13px] font-semibold text-ink">Priya Sharma</span>
            <span className="text-[11px] whitespace-nowrap text-text-tertiary">
              Video · 30 min · Thu 4:00 PM
            </span>
          </span>
          <span className="text-sm font-semibold text-ink">₹1,500</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <span className="flex h-8 items-center justify-center rounded-lg border border-border-default text-xs font-semibold text-ink">
            Decline
          </span>
          <span className="flex h-8 items-center justify-center rounded-lg bg-ink text-xs font-semibold text-white">
            Accept
          </span>
        </div>
      </div>

      <div className="absolute -top-5 -right-2 flex items-center gap-2 rounded-full border border-border-default bg-white py-2 pr-4 pl-2.5 shadow-[0_10px_30px_rgb(24_23_29/0.12)] sm:-right-8">
        <span className="flex size-7 items-center justify-center rounded-full bg-[#e8f7ee] text-[#1f9d55]">
          <CheckIcon size={14} weight="bold" />
        </span>
        <span className="flex flex-col">
          <span className="text-[11px] leading-3 text-text-tertiary">Earned in Oct</span>
          <span className="text-sm leading-5 font-semibold text-ink">₹24,300</span>
        </span>
      </div>

      <div className="absolute right-6 -bottom-[52px] hidden items-center gap-2 rounded-full bg-ink py-2 pr-4 pl-3 text-xs font-medium text-white shadow-[0_10px_30px_rgb(24_23_29/0.25)] sm:flex">
        <HandshakeIcon size={14} />
        Nike wants a collab call
      </div>
    </div>
  );
}

export function LandingPage() {
  return (
    <div className="min-h-dvh overflow-x-clip bg-white font-sans text-ink">
      <header className="sticky top-0 z-30 overflow-x-clip border-b border-border-default/70 bg-white/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5">
          <Logo />
          <nav aria-label="Main" className="hidden gap-8 text-sm text-text-secondary md:flex">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="transition-colors hover:text-ink">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-1 text-[13px] sm:gap-4 sm:text-sm">
            <Link href="/login" className="px-2 py-2 font-medium text-text-primary hover:text-ink">
              Sign In
            </Link>
            <Link
              href="/login"
              className="rounded-lg bg-ink px-3 py-2.5 font-semibold whitespace-nowrap text-white sm:px-4 transition-colors hover:bg-ink-hover"
            >
              Join as a Creator
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 right-[-10%] size-[620px] rounded-full bg-[radial-gradient(circle,rgb(89_46_255/0.14),transparent_65%)]"
          />
          <div className="relative mx-auto grid max-w-[1200px] items-center gap-16 px-5 pt-16 pb-44 lg:grid-cols-[1.05fr_1fr] lg:pt-24 lg:pb-44">
            <div className="flex flex-col items-start">
              <span className="flex items-center gap-2 rounded-full border border-border-default bg-surface-subtle px-3 py-1 text-xs font-medium text-text-secondary">
                <span className="size-1.5 rounded-full bg-brand" />
                For creators · website, calls and brand deals
              </span>
              <h1 className="mt-6 max-w-[560px] text-[40px] leading-[1.08] font-semibold tracking-[-0.02em] sm:text-[56px]">
                One link for everything you{" "}
                <span className="text-brand">earn</span> online.
              </h1>
              <p className="mt-6 max-w-[500px] text-lg leading-8 text-text-secondary">
                Get your own website in minutes, sell paid 1:1 calls to fans and
                let brands book you for collabs — all from the link in your bio.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="/login"
                  className="flex h-12 items-center gap-2 rounded-[10px] bg-ink px-6 text-base font-semibold text-white transition-colors hover:bg-ink-hover"
                >
                  Join as a Creator
                  <ArrowRightIcon size={16} aria-hidden />
                </Link>
                <a
                  href="#how"
                  className="flex h-12 items-center rounded-[10px] border border-border-default px-6 text-base font-semibold text-ink transition-colors hover:bg-surface-subtle"
                >
                  See how it works
                </a>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-text-secondary">
                {["Free to start", "No coding", "Live in 5 minutes"].map((item) => (
                  <li key={item} className="flex items-center gap-1.5">
                    <CheckIcon size={14} weight="bold" className="text-brand" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <HeroArt />
          </div>
        </section>

        <section className="border-y border-border-default bg-surface-subtle">
          <ul className="mx-auto grid max-w-[1200px] grid-cols-2 gap-y-6 px-5 py-8 text-center sm:grid-cols-4">
            {[
              ["5 min", "to go live"],
              ["1 link", "for site, calls and deals"],
              ["100%", "of requests approved by you"],
              ["Auto", "refunds when you decline"],
            ].map(([value, label]) => (
              <li key={label} className="flex flex-col gap-1">
                <span className="text-2xl font-semibold text-ink">{value}</span>
                <span className="text-sm text-text-secondary">{label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="features" className="mx-auto max-w-[1200px] scroll-mt-20 px-5 py-24">
          <p className="text-sm font-semibold text-brand">Features</p>
          <h2 className="mt-3 max-w-[620px] text-3xl leading-tight font-semibold tracking-[-0.01em] sm:text-[40px]">
            Everything a creator needs to get paid, in one place.
          </h2>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, body }) => (
              <li
                key={title}
                className="rounded-2xl border border-border-default bg-white p-7 transition-shadow hover:shadow-card"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-[#efeaff] text-brand">
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-text-secondary">{body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="how" className="scroll-mt-20 bg-ink text-white">
          <div className="mx-auto max-w-[1200px] px-5 py-24">
            <p className="text-sm font-semibold text-[#b9a6ff]">How it works</p>
            <h2 className="mt-3 text-3xl leading-tight font-semibold tracking-[-0.01em] sm:text-[40px]">
              From sign up to first booking in three steps.
            </h2>
            <ol className="mt-14 grid gap-5 md:grid-cols-3">
              {STEPS.map((step, index) => (
                <li key={step.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-white text-sm font-semibold text-ink">
                    {index + 1}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-[15px] leading-6 text-[#b5b5bd]">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="brands" className="mx-auto grid max-w-[1200px] scroll-mt-20 items-center gap-12 px-5 py-24 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-brand">For brands</p>
            <h2 className="mt-3 text-3xl leading-tight font-semibold tracking-[-0.01em] sm:text-[40px]">
              Brands book you. Your AI agent does the first call.
            </h2>
            <p className="mt-5 max-w-[480px] text-lg leading-8 text-text-secondary">
              Brands pick a time from your hours. Your agent finds out the budget,
              timeline and brief, then sends you a summary so you only say yes to
              the right deals.
            </p>
          </div>
          <figure className="rounded-3xl border border-border-default bg-surface-subtle p-8">
            <div className="flex gap-1 text-[#f5a524]" aria-label="5 out of 5">
              {[0, 1, 2, 3, 4].map((star) => (
                <StarIcon key={star} size={16} weight="fill" />
              ))}
            </div>
            <blockquote className="mt-5 text-xl leading-8 font-medium text-ink">
              “I stopped answering DMs about rates. Fans book calls, brands book
              collabs, and I just approve what fits my week.”
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <Image
                src="/images/maya.jpg"
                alt=""
                width={44}
                height={44}
                className="size-11 rounded-full object-cover"
              />
              <span className="flex flex-col">
                <span className="text-sm font-semibold">Maya Chen</span>
                <span className="text-sm text-text-tertiary">Yoga & wellness creator</span>
              </span>
            </figcaption>
          </figure>
        </section>

        <section id="faq" className="scroll-mt-20 border-t border-border-default">
          <div className="mx-auto max-w-[760px] px-5 py-24">
            <h2 className="text-center text-3xl font-semibold tracking-[-0.01em] sm:text-[40px]">
              Questions
            </h2>
            <div className="mt-10 flex flex-col gap-3">
              {FAQ.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-xl border border-border-default px-5 py-4 open:bg-surface-subtle"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold">
                    {item.q}
                    <span className="text-xl text-text-tertiary transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-[15px] leading-6 text-text-secondary">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 pb-24">
          <div className="relative mx-auto flex max-w-[1200px] flex-col items-center overflow-hidden rounded-3xl bg-brand px-6 py-16 text-center text-white">
            <PaletteIcon size={28} aria-hidden />
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.01em] sm:text-[40px]">
              Your page is five minutes away.
            </h2>
            <p className="mt-4 max-w-[460px] text-lg leading-7 text-white/80">
              Claim your username before someone else does.
            </p>
            <Link
              href="/login"
              className="mt-8 flex h-12 items-center gap-2 rounded-[10px] bg-white px-6 text-base font-semibold text-ink transition-colors hover:bg-[#ececef]"
            >
              Join as a Creator
              <ArrowRightIcon size={16} aria-hidden />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-border-default">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-text-tertiary sm:flex-row">
          <Logo />
          <p>© 2026 Creators.app. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
