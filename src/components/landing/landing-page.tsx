import Link from "next/link";

const navItems = ["Nav 1", "Nav 2", "Nav 3", "Nav 4"];

export function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col font-body leading-[normal] lg:min-h-[1396px]">
      <header className="flex items-center justify-between gap-4 bg-lofi-nav px-6 py-4">
        <div aria-hidden className="h-6 w-[110px] min-w-0 bg-lofi-logo" />
        <nav className="hidden gap-8 bg-white text-sm leading-[17px] text-lofi-text md:flex">
          {navItems.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </nav>
        <div className="flex items-center shrink-0 justify-end gap-4 text-sm leading-[17px] whitespace-nowrap sm:gap-6 lg:w-[466.67px]">
          <Link href="/login" className="text-[#000100]">
            Sign In
          </Link>
          <Link
            href="/login"
            className="rounded-[4px] bg-lofi-ink px-4 py-2 text-white"
          >
            Join as a Creator
          </Link>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center gap-5 bg-lofi-hero px-6 py-16 text-center lg:py-24">
        <p className="text-xs leading-[15px] tracking-[0.1em] text-lofi-muted">
          PLACEHOLDER EYEBROW TEXT
        </p>
        <h1 className="max-w-[760px] text-4xl leading-[normal] font-bold text-lofi-heading md:text-5xl md:leading-[58px]">
          Lo-Fi Dummy Headline Goes Here
        </h1>
        <p className="max-w-[560px] text-lg leading-[22px] text-lofi-text">
          Placeholder supporting copy for the dummy landing page. This text
          stands in for real messaging until content is finalized.
        </p>
        <div className="flex items-start gap-3 text-sm leading-[17px]">
          <Link
            href="/login"
            className="w-[126px] rounded-[4px] bg-lofi-button py-3 text-white"
          >
            Get Started
          </Link>
          <button
            type="button"
            className="w-[126px] rounded-[4px] border border-lofi-border bg-white py-3 text-lofi-button"
          >
            Learn More
          </button>
        </div>
        <div className="flex aspect-[1000/460] w-full max-w-[1000px] items-center justify-center bg-lofi-image text-sm text-lofi-muted">
          IMAGE PLACEHOLDER
        </div>
      </main>
    </div>
  );
}
