import Image from "next/image";
import Link from "next/link";

const SECTIONS = [
  {
    id: "features",
    nav: "Features",
    title: "Your own website",
    body: "Pick a color and a font, and your page is ready to share from your bio.",
  },
  {
    id: "how",
    nav: "How it works",
    title: "Calls on your hours",
    body: "Set when you are free. Fans request a paid call and you accept or decline.",
  },
  {
    id: "brands",
    nav: "For brands",
    title: "Brands in one place",
    body: "Brands book a time to talk collabs, next to the calls from your fans.",
  },
  {
    id: "faq",
    nav: "FAQ",
    title: "Can’t make a call?",
    body: "Decline it in one click. The fan is refunded and can pick another time.",
  },
];

/**
 * Follows the layout of the placeholder landing page in the design: top bar,
 * centred hero, two buttons and one wide image, with real content.
 */
export function LandingPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-white font-sans text-ink">
      <header className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-border-default bg-white px-4 py-4 sm:px-6">
        <Link
          href="/"
          aria-label="Creators.app"
          className="flex shrink-0 items-center gap-2 lg:w-[280px]"
        >
          <span className="size-6 rounded-[6px] bg-ink" aria-hidden />
          <span className="hidden text-base font-semibold min-[420px]:inline">
            Creators.app
          </span>
        </Link>
        <nav
          aria-label="Main"
          className="hidden gap-8 text-sm text-text-secondary md:flex"
        >
          {SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="transition-colors hover:text-ink"
            >
              {section.nav}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center justify-end gap-4 text-sm whitespace-nowrap sm:gap-6 lg:w-[280px]">
          <Link href="/login" className="hover:underline">
            Sign In
          </Link>
          <Link
            href="/login"
            className="rounded-lg bg-ink px-4 py-2 font-medium text-white transition-colors hover:bg-ink-hover"
          >
            Join as a Creator
          </Link>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center px-4 pt-16 pb-16 sm:px-6 lg:pt-24">
        <p className="text-xs tracking-[0.1em] text-text-tertiary">
          FOR CREATORS
        </p>
        <h1 className="mt-5 max-w-[760px] text-center text-4xl text-balance leading-tight font-bold tracking-[-0.01em] md:text-5xl md:leading-[58px]">
          One link for everything you earn online
        </h1>
        <p className="mt-5 max-w-[560px] text-center text-lg leading-7 text-text-secondary">
          Get your own website, sell 1:1 calls to fans and let brands book you,
          all from the link in your bio.
        </p>
        <div className="mt-7 flex gap-3 text-sm font-medium">
          <Link
            href="/login"
            className="flex h-11 w-[126px] items-center justify-center rounded-lg bg-ink text-white transition-colors hover:bg-ink-hover"
          >
            Get Started
          </Link>
          <a
            href="#features"
            className="flex h-11 w-[126px] items-center justify-center rounded-lg border border-border-default transition-colors hover:bg-surface-subtle"
          >
            Learn More
          </a>
        </div>

        <Image
          src="/images/bookings.png"
          alt="The bookings page: call requests from fans, upcoming calls and the next call"
          width={2160}
          height={994}
          priority
          sizes="(min-width: 1048px) 1000px, 100vw"
          className="mt-12 h-auto w-full max-w-[1000px] rounded-2xl border border-border-default shadow-card"
        />

        <ul className="mt-16 grid w-full max-w-[1000px] gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {SECTIONS.map((section) => (
            <li key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="text-base font-semibold">{section.title}</h2>
              <p className="mt-2 text-sm leading-[22px] text-text-secondary">
                {section.body}
              </p>
            </li>
          ))}
        </ul>
      </main>

      <footer className="border-t border-border-default py-6 text-center text-sm text-text-tertiary">
        © 2026 Creators.app
      </footer>
    </div>
  );
}
