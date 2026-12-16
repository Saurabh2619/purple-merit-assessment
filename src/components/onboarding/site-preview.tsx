"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  CaretDownIcon,
  ImageIcon,
  LockIcon,
  PaperPlaneTiltIcon,
  PlayIcon,
  PushPinIcon,
  SealCheckIcon,
  VideoCameraIcon,
} from "@phosphor-icons/react";

/** The preview is a real 1440px page, shown at the scale used in the design. */
const PAGE_WIDTH = 1440;
const MIN_ZOOM = 0.42;
const DESIGN_ZOOM = 791 / PAGE_WIDTH;

export function SitePreview({
  username,
  color,
  fontFamily,
}: {
  username: string;
  color: string;
  fontFamily: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(DESIGN_ZOOM);

  useEffect(() => {
    const node = frame.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      // 9px on the right belongs to the scrollbar.
      const fit = (entry.contentRect.width - 7) / PAGE_WIDTH;
      setZoom(Math.max(MIN_ZOOM, fit));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={frame}
      aria-label="Website preview"
      className="h-[763px] w-full min-w-0 overflow-hidden rounded-2xl border border-border-default bg-white shadow-[0_8px_24px_rgb(0_0_0/0.08)]"
    >
      <div className="flex h-11 items-center gap-2 bg-surface-muted pl-4">
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="size-2 rounded-full bg-[#d1d1d1]" />
        ))}
        <span className="max-w-[70%] truncate rounded-full bg-white px-3 py-[5px] font-body text-xs leading-[15px] text-text-tertiary">
          creators.app/{username}
        </span>
      </div>
      <div
        role="region"
        tabIndex={0}
        aria-label="Scrollable website preview"
        className="preview-scroll h-[717px] overflow-auto outline-none"
      >
        <div
          style={
            {
              zoom,
              width: PAGE_WIDTH,
              fontFamily,
              "--accent": color,
            } as React.CSSProperties
          }
          className="text-text-primary"
        >
          <SiteHeader />
          <div className="relative mx-20 flex gap-[23px] pt-[50px] pb-16">
            <ProfileColumn />
            <FeedColumn />
            <OffersColumn />
          </div>
          <SiteFooter />
        </div>
      </div>
    </section>
  );
}

/** Buttons inside the preview are only a picture of the site. */
function FakeButton({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`flex items-center justify-center rounded-lg bg-(--accent) text-base font-semibold text-white ${className}`}
    >
      {children}
    </span>
  );
}

function SiteHeader() {
  return (
    <div className="sticky top-0 z-10 h-[72px] border-b border-border-default bg-white text-base leading-5 font-semibold">
      <span className="absolute top-6 left-10">Home</span>
      <span className="absolute top-12 left-10 h-0.5 w-[45px] bg-text-primary" />
      <span className="absolute top-6 left-[117px] text-text-secondary">
        Exclusive
      </span>
      <span className="absolute top-8 left-[1196px]">Log In</span>
      <FakeButton className="absolute top-4 left-[1266px] h-[49.5px] w-[82.6px]">
        Join
      </FakeButton>
      <span className="absolute top-[18px] left-[1364px] flex size-9 items-center justify-center rounded-full bg-surface-subtle">
        <PaperPlaneTiltIcon size={16} />
      </span>
    </div>
  );
}

const highlights = ["Yoga", "Recipes", "Studio", "Q&A", "Travel", "Tips"];

function ProfileColumn() {
  return (
    <div className="sticky top-[122px] flex w-96 shrink-0 flex-col gap-[25px] self-start">
      <div className="relative h-[622px] overflow-hidden rounded-t-3xl rounded-b-2xl bg-surface-muted">
        <div className="relative h-[400px] overflow-hidden rounded-3xl">
          {/* eslint-disable-next-line @next/next/no-img-element -- scaled preview */}
          <img
            src="/images/hero.jpg"
            alt=""
            className="size-full object-cover"
          />
        </div>
        <div className="absolute top-[347px] left-[22px] w-[340px]">
          <div className="flex flex-col items-center gap-1.5">
            {/* eslint-disable-next-line @next/next/no-img-element -- scaled preview */}
            <img
              src="/images/maya.jpg"
              alt=""
              className="size-[108px] rounded-full border-3 border-(--accent) object-cover"
            />
            <span className="flex items-center gap-1.5 text-[22px] leading-[29px] font-semibold">
              Maya Chen
              <SealCheckIcon size={19} />
            </span>
          </div>
          <p className="mt-[15px] text-center text-sm leading-[18px] text-text-secondary">
            Yoga teacher &amp; wellness coach · slow living advocate. Sharing
            what&apos;s helping me build a life that feels good, one mindful
            step at a time{" "}
            <span className="text-[13px] font-semibold text-(--accent)">
              see more
            </span>
          </p>
          <div className="mt-[15px] flex gap-2.5">
            <FakeButton className="h-[49.5px] flex-1">Send Enquiry</FakeButton>
            <span className="flex h-12 flex-1 items-center justify-center gap-[5px] rounded-xl border border-border-default bg-white text-base font-semibold">
              Connect
              <CaretDownIcon size={14} />
            </span>
          </div>
        </div>
      </div>
      <div className="h-[144px] overflow-hidden rounded-2xl bg-surface-muted p-3">
        <p className="text-lg leading-6 font-semibold">Highlights</p>
        <div className="mt-[18px] flex gap-2">
          {highlights.map((name) => (
            <div key={name} className="w-[60px] shrink-0 text-center">
              <div className="checker size-[60px] rounded-xl" />
              <p className="mt-1.5 text-[10px] leading-[13px] font-medium text-text-secondary">
                {name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FeedColumn() {
  return (
    <div className="flex w-[550px] shrink-0 flex-col gap-3.5">
      <div className="flex gap-2.5 text-sm leading-5 font-semibold">
        <span className="flex h-[38px] items-center rounded-[18px] bg-text-primary px-4 text-white">
          All
        </span>
        {["Members Only", "Public"].map((name) => (
          <span
            key={name}
            className="flex h-[38px] items-center rounded-[18px] border border-border-default px-4 text-text-secondary"
          >
            {name}
          </span>
        ))}
      </div>
      <p className="h-6 text-[15px] leading-5 font-semibold">Recent</p>

      <Post
        time="1h ago"
        pinned
        caption="Sunday market haul + what’s in my studio bag this week"
      >
        <div className="grid h-[340px] grid-cols-[319px_113px_113px] grid-rows-2 gap-[3px] overflow-hidden rounded-2xl">
          <Tile large className="row-span-2" />
          <Tile />
          <Tile />
          <Tile />
          <div className="relative flex items-center justify-center bg-[#535251] text-2xl font-semibold text-white">
            +3
          </div>
        </div>
      </Post>
      <Post
        time="2h ago"
        caption="Three things I wish someone told me before my first year of teaching yoga: your body will not look like your students’ bodies, rest is a practice not a reward, and the..."
        more
      />
      <Post time="5h ago" caption="Studio shoot">
        <div className="grid h-[340px] grid-cols-[319px_228px] grid-rows-2 gap-[3px] overflow-hidden rounded-2xl">
          <Tile large className="row-span-2" />
          <Tile large />
          <Tile large />
        </div>
      </Post>
      <Post
        time="18h ago"
        caption="Quick tip: reset your breath before a hard set"
      >
        <div className="relative mx-auto flex h-[440px] w-[248px] items-center justify-center rounded-2xl bg-[#242429]">
          <span className="flex size-[52px] items-center justify-center rounded-full bg-white/92">
            <PlayIcon size={18} weight="fill" />
          </span>
          <Chip className="right-2.5 bottom-2.5">0:18</Chip>
        </div>
      </Post>
      <Post
        time="20h ago"
        badge="New Post"
        caption="“Zone 2 cardio this week — who’s in?”"
      />
      <Post
        time="1d ago"
        caption="Full studio walkthrough + gear list (members bonus cut)"
        last
      >
        <div className="relative flex h-[309px] flex-col items-center justify-center gap-3 rounded-2xl bg-[#242429]">
          <LockIcon size={24} color="#fff" />
          <span className="rounded-[10px] bg-white px-4 py-2.5 text-sm leading-[18px] font-semibold">
            Unlock · ₹99
          </span>
          <VideoCameraIcon
            size={20}
            color="#fff"
            className="absolute top-4 right-4"
          />
          <Chip className="top-4 left-4">16:9</Chip>
          <Chip className="right-4 bottom-4">0:32</Chip>
        </div>
      </Post>
    </div>
  );
}

function Post({
  time,
  caption,
  pinned,
  badge,
  more,
  last,
  children,
}: {
  time: string;
  caption: string;
  pinned?: boolean;
  badge?: string;
  more?: boolean;
  last?: boolean;
  children?: ReactNode;
}) {
  return (
    <>
      <article className="pb-[9px]">
        <div className="flex h-5 items-center gap-[7px] text-[13px] leading-4 text-text-tertiary">
          {pinned && (
            <span className="flex items-center gap-[5px] font-semibold">
              <PushPinIcon size={13} />
              Pinned
            </span>
          )}
          {time}
          {badge && (
            <span className="ml-auto rounded-[7px] bg-[#e6ecff] px-[9px] py-1 text-[11px] leading-[14px] font-semibold text-[#3753ca]">
              {badge}
            </span>
          )}
        </div>
        {children && <div className={pinned ? "mt-3" : "mt-2"}>{children}</div>}
        <p
          className={`text-base leading-5 font-medium ${
            children ? (pinned ? "mt-3" : "mt-4") : "mt-2"
          }`}
        >
          {caption}
        </p>
        {more && (
          <p className="mt-[9px] text-[13px] leading-4 font-semibold text-ink">
            see more
          </p>
        )}
      </article>
      {!last && <div className="h-px shrink-0 bg-[#f0eeeb]" />}
    </>
  );
}

function Tile({
  large,
  className = "",
}: {
  large?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center bg-[#d0cecb] ${className}`}
    >
      <ImageIcon size={large ? 24 : 20} />
    </div>
  );
}

function Chip({
  children,
  className,
}: {
  children: string;
  className: string;
}) {
  return (
    <span
      className={`absolute rounded-[7px] bg-black/55 px-[9px] py-1 text-xs leading-4 font-semibold text-white ${className}`}
    >
      {children}
    </span>
  );
}

const plans = [
  {
    name: "Community",
    price: "₹199",
    perk: "Community posts & Lives",
    gap: "mt-2.5",
  },
  {
    name: "Inner Circle",
    price: "₹599",
    perk: "Everything + 1:1 access",
    gap: "mt-[5px]",
  },
];

function OffersColumn() {
  return (
    <div className="sticky top-[122px] w-[300px] shrink-0 self-start">
      <div className="relative h-[280px] overflow-hidden rounded-3xl bg-[linear-gradient(135deg,var(--accent)_0%,#1f192f_75%)] text-white">
        <div className="absolute -top-20 left-40 size-[220px] rounded-full bg-white/8" />
        <span className="absolute top-5 left-5 flex items-center gap-1.5 rounded-lg bg-white/16 px-2.5 py-[5px] text-[11px] leading-[14.5px] font-semibold">
          <span className="size-1.5 rounded-full bg-[#ff5a5f]" />
          UPCOMING EVENT
        </span>
        <p className="absolute top-[152px] left-5 w-[260px] text-xl leading-[25.5px] font-semibold">
          Live Q&amp;A: Building a
          <br />
          Slow Morning Routine
        </p>
        <p className="absolute top-[218px] left-5 text-[13px] leading-4 text-white/75">
          Sun, Aug 24 · 7:00 PM
        </p>
        <span className="absolute top-[225px] left-5 rounded-[10px] bg-white px-4 py-[9px] text-[13px] leading-4 font-semibold text-text-primary">
          Set Reminder
        </span>
      </div>
      <div className="mt-2.5 flex justify-center gap-1.5">
        <span className="h-1.5 w-4 rounded-full bg-text-primary" />
        <span className="size-1.5 rounded-full bg-border-default" />
        <span className="size-1.5 rounded-full bg-border-default" />
      </div>
      <div className="mt-[23px] flex items-center justify-between">
        <p className="text-lg leading-6 font-semibold">Subscriptions</p>
        <p className="text-[13px] leading-4 font-semibold text-ink">
          View all ›
        </p>
      </div>
      {plans.map((plan) => (
        <div
          key={plan.name}
          className="mt-[13px] rounded-2xl border border-border-default bg-surface-muted p-5"
        >
          <p className="text-base leading-5 font-semibold">{plan.name}</p>
          <p className="mt-[5px] text-[22px] leading-7 font-semibold">
            {plan.price}
            <span className="ml-1 text-[13px] font-normal text-text-secondary">
              /mo
            </span>
          </p>
          <p className="mt-2 text-[13px] leading-4 text-text-secondary">
            {plan.perk}
          </p>
          <FakeButton className={`h-[49.5px] ${plan.gap}`}>
            Subscribe
          </FakeButton>
        </div>
      ))}
    </div>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-border-default px-20 py-8 text-sm">
      <div className="flex items-center justify-between">
        <span />
        <span className="font-semibold">2.4K Subscribers</span>
      </div>
      <div className="mt-6 flex items-center justify-between border-t border-[#f0eeeb] pt-[18px] text-[13px] text-text-tertiary">
        © 2026 Maya Chen · creators.app/mayachen
        <span className="rounded-[10px] border border-border-default bg-surface-muted px-5 py-2.5 text-sm font-semibold text-text-primary">
          Create your own website
        </span>
      </div>
    </footer>
  );
}
