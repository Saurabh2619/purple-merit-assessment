import Link from "next/link";
import {
  ArrowUpRightIcon,
  CalendarIcon,
  HandshakeIcon,
} from "@phosphor-icons/react/dist/ssr";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";

const RINGS = [80, 145, 205, 270];

function HeroArt() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-0 right-0 hidden h-full w-[440px] lg:block"
    >
      {RINGS.map((radius) => (
        <span
          key={radius}
          style={{ width: radius * 2, height: radius * 2, left: 250 - radius, top: 202 - radius }}
          className="absolute rounded-full border border-white/[0.09]"
        />
      ))}
      <div className="absolute top-[124px] left-[60px] w-[262px] rotate-[4deg] rounded-[14px] bg-white px-[17px] pt-[18px] pb-[17px] shadow-[0_10px_30px_rgb(0_0_0/0.35)]">
        <div className="flex items-center gap-2.5">
          <span className="flex size-6 items-center justify-center rounded-full bg-[#f5f6f9] text-[9px] font-medium text-text-primary">
            P
          </span>
          <span className="flex flex-1 flex-col">
            <span className="text-[13px] leading-4 font-semibold text-ink">
              Priya Sharma
            </span>
            <span className="text-[10px] leading-[14px] text-text-tertiary">
              Video · 30 min · Thu 4:00 PM
            </span>
          </span>
          <span className="text-sm font-semibold text-ink">₹1,500</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-1.5">
          <span className="flex h-[37px] items-center justify-center rounded-lg border border-border-default text-[13px] font-semibold text-ink">
            Decline
          </span>
          <span className="flex h-[37px] items-center justify-center rounded-lg bg-ink text-[13px] font-semibold text-white">
            Accept
          </span>
        </div>
      </div>
      <span className="absolute top-[260px] left-[173px] flex h-[25px] items-center gap-1.5 rounded-full bg-white px-[11px] text-[10px] font-medium text-ink">
        <HandshakeIcon size={11} />
        Nike wants a collab call
      </span>
    </div>
  );
}

const STEPS = [
  {
    number: 1,
    title: "Set your hours & prices",
    body: "Pick when people can book you and what each call costs — all on one page.",
    optional: false,
  },
  {
    number: 2,
    title: "Let AI take brand calls",
    body: "Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.",
    optional: true,
  },
];

export function BookingsIntro() {
  return (
    <DashboardShell active="Bookings">
      <div className="flex flex-col px-4 pt-6 pb-12 sm:px-6 lg:pt-[43px] lg:pr-10 lg:pl-[46px]">
        <h1 className="text-2xl leading-[31px] font-semibold text-ink">
          Bookings
        </h1>
        <p className="mt-[3px] text-sm leading-[18px] text-text-secondary">
          Get booked for 1:1 calls by fans and brands.
        </p>

        <section className="relative mt-[19px] overflow-hidden rounded-3xl bg-ink px-6 py-10 text-white sm:px-14 lg:h-[403px] lg:max-w-[1093px] lg:pt-[56px]">
          <HeroArt />
          <p className="relative text-xs leading-4 font-semibold tracking-[2px] text-[#b5b5bd] uppercase">
            Bookings · 1:1 calls
          </p>
          <h2 className="relative mt-[17px] text-[28px] leading-9 font-semibold sm:text-4xl sm:leading-[46px]">
            Get paid for your time,
            <br />
            and let brands come to you
          </h2>
          <p className="relative mt-[17px] max-w-[520px] text-base leading-[25px] text-[#d4d4d8]">
            Fans book paid video or voice calls with you. Brands book calls to
            talk collabs. You set the hours and prices — and approve every
            request.
          </p>
          <Link
            href="/bookings/availability"
            className="relative mt-[18px] flex h-[47px] w-fit items-center gap-2.5 rounded-[10px] bg-white px-[22px] text-base font-semibold text-ink transition-colors hover:bg-[#ececef]"
          >
            Set up bookings
            <ArrowUpRightIcon size={14} aria-hidden />
          </Link>
          <p className="relative mt-[19px] text-[13px] leading-4 text-[#8a8a94]">
            Takes about 3 minutes. Nothing goes live until you share your link.
          </p>
        </section>

        <section className="mt-[25px] rounded-2xl border border-border-default lg:max-w-[1093px]">
          <div className="flex h-[53px] items-center justify-between gap-4 border-b border-border-default px-7">
            <p className="text-xs leading-4 font-semibold tracking-[2px] text-text-secondary">
              GET STARTED · 2 STEPS + 2 s OPTIONAL
            </p>
            <p className="flex shrink-0 items-center gap-2.5 text-xs leading-4 text-text-secondary">
              <span className="hidden gap-1 sm:flex" aria-hidden>
                <span className="h-[3px] w-7 rounded-full bg-border-default" />
                <span className="h-[3px] w-7 rounded-full bg-border-default" />
              </span>
              0 of 2 done
            </p>
          </div>
          <ol className="grid md:grid-cols-2">
            {STEPS.map((step) => (
              <li
                key={step.number}
                className="flex flex-col px-7 pt-6 pb-7 not-first:border-t not-first:border-border-default md:not-first:border-t-0 md:not-first:border-l"
              >
                <span className="flex size-[30px] items-center justify-center rounded-lg bg-[#f5f6f9] text-xs font-semibold text-ink">
                  {step.number}
                </span>
                <h3 className="mt-[9px] flex items-center gap-2.5 text-lg leading-6 font-semibold text-ink">
                  {step.title}
                  {step.optional ? (
                    <span className="flex h-5 items-center rounded-full bg-[#f5f6f9] px-2.5 text-[11px] leading-[14px] font-medium text-text-secondary">
                      Optional
                    </span>
                  ) : null}
                </h3>
                <p className="mt-[9px] text-sm leading-[21px] text-text-secondary">
                  {step.body}
                </p>
                {step.optional ? null : (
                  <Link
                    href="/bookings/availability"
                    className="mt-6 flex h-[33px] w-fit items-center gap-2 rounded-lg bg-ink px-3.5 text-[13px] font-semibold text-white transition-colors hover:bg-ink-hover"
                  >
                    <CalendarIcon size={13} aria-hidden />
                    Set hours &amp; prices
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </section>
      </div>
    </DashboardShell>
  );
}
