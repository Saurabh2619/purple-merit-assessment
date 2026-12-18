"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowUpRightIcon,
  BellIcon,
  BroadcastIcon,
  CalendarIcon,
  CaretRightIcon,
  CheckIcon,
  ClockIcon,
  DotsThreeIcon,
  LinkSimpleIcon,
  PhoneIcon,
  SparkleIcon,
  TrendUpIcon,
  VideoCameraIcon,
  WalletIcon,
} from "@phosphor-icons/react";
import {
  rupees,
  type CallKind,
  type CallRequest,
  type UpcomingCall,
} from "@/lib/bookings";

export type CallPhase = "waiting" | "join" | "live";

export function KindIcon({ kind, size = 12 }: { kind: CallKind; size?: number }) {
  const Icon = kind === "Video" ? VideoCameraIcon : PhoneIcon;
  return <Icon size={size} className="shrink-0" aria-hidden />;
}

export function Letter({
  name,
  size = 24,
  className = "",
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      style={{ width: size, height: size }}
      className={`flex shrink-0 items-center justify-center rounded-full bg-[#f5f6f9] font-medium text-text-primary ${className}`}
    >
      {name[0]}
    </span>
  );
}

export function SectionHead({
  title,
  count,
  aside,
}: {
  title: string;
  count: number;
  aside?: string;
}) {
  return (
    <div className="flex h-[18px] items-center gap-2">
      <h2 className="text-[11px] leading-[14px] font-semibold tracking-[0.6px] text-text-secondary uppercase">
        {title}
      </h2>
      <span className="rounded-full bg-[#f5f6f9] px-[7px] py-0.5 text-[11px] leading-[14px] font-semibold text-ink">
        {count}
      </span>
      {aside ? (
        <p className="ml-auto hidden text-xs leading-[14px] text-[#8a8a94] sm:block">
          {aside}
        </p>
      ) : null}
    </div>
  );
}

export function StatCards() {
  const stats = [
    "Total live streams",
    "Total video calls",
    "Total audio calls",
    "Total bookings",
  ];
  return (
    <div className="flex flex-col gap-6 lg:h-[158px] lg:w-[1093px] lg:max-w-full">
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((label) => (
          <li
            key={label}
            className="flex h-[134px] min-w-0 flex-col gap-[21px] rounded-[7px] border border-[#ededed] bg-white px-2.5 pt-2.5 pb-6"
          >
            <div className="flex h-16 shrink-0 items-start gap-[5px] rounded-[4px] bg-[#f5f5f5] p-1.5">
              <span className="mt-0.5 flex rounded-[4px] bg-[#e5deeb] p-0.5 text-[#7b5ea7]">
                <BroadcastIcon size={15} />
              </span>
              <span className="flex flex-col gap-[3px]">
                <span className="text-[15px] leading-[21px] text-[#757575]">
                  {label}
                </span>
                <span className="text-lg leading-5 font-semibold text-black">
                  1,000
                </span>
              </span>
            </div>
            <p className="flex items-center gap-1 text-base leading-[22px] text-[#757575]">
              <span className="flex size-[21px] items-center justify-center text-[#14ae5c]">
                <TrendUpIcon size={17} />
              </span>
              <span className="font-medium text-[#14ae5c]">+12</span> from last week
            </p>
          </li>
        ))}
      </ul>
      <hr className="hidden border-[#ededed] lg:block" />
    </div>
  );
}

function OutlineButton({
  children,
  onClick,
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex h-[34px] items-center justify-center gap-1.5 rounded-lg border border-border-default bg-white px-3.5 text-[13px] leading-4 font-semibold text-ink transition-colors hover:bg-surface-subtle ${className}`}
    >
      {children}
    </button>
  );
}

function InkButton({
  children,
  onClick,
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex h-[34px] items-center justify-center gap-1.5 rounded-lg bg-ink px-3.5 text-[13px] leading-4 font-semibold text-white transition-colors hover:bg-ink-hover ${className}`}
    >
      {children}
    </button>
  );
}

export function RespondChip({ value }: { value: string }) {
  return (
    <span className="flex h-5 items-center gap-1 rounded-full bg-[#fff4e5] px-2.5 text-[11px] leading-[14px] font-medium text-[#c7731a]">
      <ClockIcon size={11} aria-hidden />
      Respond in {value}
    </span>
  );
}

export function RequestCard({
  request,
  onDetails,
  onDecline,
  onAccept,
  highlighted = false,
  showConflict = true,
  showMessage = false,
  acceptCheck = false,
}: {
  request: CallRequest;
  onDetails: () => void;
  onDecline: () => void;
  onAccept: () => void;
  highlighted?: boolean;
  showConflict?: boolean;
  showMessage?: boolean;
  acceptCheck?: boolean;
}) {
  const conflict = request.conflict && showConflict;
  return (
    <article
      className={`flex flex-col rounded-xl bg-white px-5 pt-5 pb-5 ${
        highlighted
          ? "border-2 border-ink"
          : "border border-border-default"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="flex min-w-0 flex-1 gap-2">
          <Letter name={request.name} className="text-[11px]" />
          <div className="flex min-w-0 flex-col gap-1.5">
            <p className="flex flex-wrap items-center gap-x-[18px] gap-y-1">
              <span className="text-[15px] leading-5 font-semibold text-ink">
                {request.name}
              </span>
              <span className="flex items-center gap-1.5 text-[11px] leading-[14px] text-text-primary">
                <KindIcon kind={request.kind} />
                {request.kind} · {request.minutes} min
              </span>
            </p>
            <p className="truncate text-[13px] leading-4 text-text-tertiary">
              {request.handle} · {request.note}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1.5">
          <p className="text-base leading-5 font-semibold text-ink">
            {rupees(request.price)}
          </p>
          <RespondChip value={request.respondIn} />
        </div>
      </div>

      <p className="mt-[15px] flex items-center gap-2 text-[13px] leading-4 font-medium text-text-primary">
        <CalendarIcon size={13} className="text-text-tertiary" aria-hidden />
        {request.day} · {request.time}
      </p>

      {conflict ? (
        <p className="mt-2.5 flex w-fit items-center gap-2 rounded-md bg-[#f5f6f9] px-2.5 py-1 text-[11px] leading-[14px] text-text-primary">
          <ClockIcon size={11} aria-hidden />
          1 other request for this time · the first one you accept gets the slot
        </p>
      ) : null}

      {showMessage ? (
        <p className="mt-2.5 truncate text-[13px] leading-4 text-text-secondary">
          “{request.message}”
        </p>
      ) : null}

      <div
        className={`flex items-center justify-between gap-3 ${
          showMessage ? "mt-4" : conflict ? "mt-3.5" : "mt-[15px]"
        }`}
      >
        <button
          type="button"
          onClick={onDetails}
          className="flex items-center gap-1 text-[13px] leading-4 font-medium text-text-primary hover:text-ink"
        >
          View details <CaretRightIcon size={11} aria-hidden />
        </button>
        <div className="flex gap-2.5">
          <OutlineButton onClick={onDecline} className="w-[78px]">Decline</OutlineButton>
          <InkButton onClick={onAccept}>
            {acceptCheck ? <CheckIcon size={14} aria-hidden /> : null}
            Accept
          </InkButton>
        </div>
      </div>
    </article>
  );
}

function RowMenu({
  call,
  onCancel,
  onReschedule,
}: {
  call: UpcomingCall;
  onCancel: () => void;
  onReschedule: () => void;
}) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        aria-label={`More options for ${call.name}`}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex size-6 items-center justify-center rounded-md text-text-secondary hover:bg-[#f5f6f9]"
      >
        <DotsThreeIcon size={18} weight="bold" />
      </button>
      {open ? (
        <div
          role="menu"
          onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
          className="absolute top-8 right-0 z-10 flex w-44 flex-col rounded-[10px] border border-border-default bg-white p-1 shadow-card"
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onReschedule();
            }}
            className="rounded-md px-3 py-2 text-left text-[13px] text-text-primary hover:bg-[#f5f6f9]"
          >
            Reschedule
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onCancel();
            }}
            className="rounded-md px-3 py-2 text-left text-[13px] text-danger hover:bg-[#fdeceb]"
          >
            Cancel call
          </button>
        </div>
      ) : null}
    </div>
  );
}

export function UpcomingRow({
  call,
  phase,
  onCancel,
  onJoin,
  onDetails,
  onReschedule,
}: {
  call: UpcomingCall;
  phase: CallPhase;
  onCancel: () => void;
  onDetails: () => void;
  onReschedule: () => void;
  onJoin: () => void;
}) {
  return (
    <li className="flex items-center gap-4 border-t border-border-default py-4 pr-[26px] pl-5 first:border-t-0">
      <span
        className={`flex size-[54px] shrink-0 flex-col items-center justify-center rounded-lg ${
          call.today ? "bg-ink text-white" : "bg-[#f5f6f9] text-ink"
        }`}
      >
        <span
          className={`mb-px text-[9px] leading-[11px] font-medium tracking-[0.3px] uppercase ${
            call.today ? "text-[#d4d4d8]" : "text-text-tertiary"
          }`}
        >
          {call.dayLabel}
        </span>
        <span className="text-lg leading-6 font-semibold">{call.date}</span>
      </span>

      <div className="flex min-w-0 flex-1 gap-2">
        <Letter name={call.name} className="text-[11px]" />
        <div className="flex min-w-0 flex-col gap-1.5">
          <p className="text-sm leading-[18px] font-semibold text-ink">
            {call.name}
          </p>
          <p className="flex items-center gap-2 truncate text-[13px] leading-4 text-text-secondary">
            <KindIcon kind={call.kind} size={13} />
            <span className="truncate">
              {call.time} · {call.kind} · {call.minutes} min ·{" "}
              {rupees(call.price)}
            </span>
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-[21px]">
        {call.today ? (
          phase === "waiting" ? (
            <span className="mr-[9px] hidden items-center gap-1.5 text-xs leading-4 font-medium text-text-primary sm:flex">
              <ClockIcon size={12} aria-hidden />
              Starts in 2h 15m
            </span>
          ) : (
            <span className="flex items-center gap-2.5">
              {phase === "join" ? (
                <span className="hidden h-[26px] items-center gap-1.5 rounded-full bg-[#e8f7ee] px-2.5 text-[11px] font-medium text-[#1f9d55] sm:flex">
                  <ClockIcon size={11} aria-hidden />
                  Starts in 8 min
                </span>
              ) : (
                <span className="hidden h-[22px] items-center gap-1.5 rounded-full bg-[#fdeceb] px-2.5 text-[11px] font-medium text-[#e5484d] sm:flex">
                  <span className="size-1.5 rounded-full bg-[#e5484d]" />
                  Live
                </span>
              )}
              <button
                type="button"
                onClick={onJoin}
                className={`flex h-[33px] items-center gap-2 rounded-lg px-3.5 text-[13px] font-semibold text-white ${
                  phase === "join"
                    ? "bg-ink hover:bg-ink-hover"
                    : "bg-[#e5484d] hover:bg-[#d93d42]"
                }`}
              >
                <VideoCameraIcon size={13} aria-hidden />
                {phase === "join" ? "Join" : "Join now"}
              </button>
            </span>
          )
        ) : (
          <OutlineButton
            onClick={onDetails}
            className="!h-[35px] w-[74px] max-sm:hidden"
          >Details</OutlineButton>
        )}
        <RowMenu call={call} onCancel={onCancel} onReschedule={onReschedule} />
      </div>
    </li>
  );
}

export function NextCallCard({
  phase,
  call,
  onJoin,
}: {
  phase: CallPhase;
  call?: UpcomingCall;
  onJoin: () => void;
}) {
  if (!call) {
    return (
      <section className="rounded-[14px] bg-ink px-5 pt-[18px] pb-5 text-white">
        <span className="rounded-full bg-[#2b2a33] px-2.5 py-1 text-[11px] text-[#c9c9d0]">
          Next call
        </span>
        <p className="mt-4 text-sm text-[#a6a6ad]">No upcoming calls.</p>
      </section>
    );
  }

  const top = {
    waiting: ["Next call", "in 2h 15m"],
    join: ["Next call", "in 8 min"],
    live: ["Live now", "Started 2 min ago"],
  }[phase];

  return (
    <section className="flex flex-col rounded-[14px] bg-ink px-5 pt-5 pb-5 text-white">
      <div className="flex items-center justify-between">
        <span className="flex h-[21px] items-center rounded-full bg-[#2b2a33] px-2.5 text-[11px] leading-[14px] text-[#c9c9d0]">
          {top[0]}
        </span>
        <span className="text-xs leading-4 text-[#e5e5e8]">
          {top[1]}
        </span>
      </div>
      <div className="mt-[15px] flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-full bg-[#2b2a33] text-base font-medium">
          {call.name[0]}
        </span>
        <div className="flex flex-col gap-[3px]">
          <p className="text-[15px] leading-5 font-semibold">{call.name}</p>
          <p className="text-xs leading-4 text-[#a6a6ad]">
            Today · 4:00 PM · {call.kind} · {call.minutes} min
          </p>
        </div>
      </div>
      {phase === "waiting" ? (
        <button
          type="button"
          disabled
          className="mt-[15px] flex h-[33px] items-center justify-center rounded-lg bg-[#2b2a33] text-[13px] font-medium text-[#d4d4d8]"
        >
          Opens at 3:50 PM
        </button>
      ) : (
        <button
          type="button"
          onClick={onJoin}
          className={`mt-[15px] flex h-[33px] items-center justify-center rounded-lg text-[13px] font-semibold transition-colors ${
            phase === "join"
              ? "bg-white text-ink hover:bg-[#ececef]"
              : "bg-[#e5484d] text-white hover:bg-[#d93d42]"
          }`}
        >
          {phase === "join" ? "Join call" : "Join now"}
        </button>
      )}
      <p className="mt-[13px] text-[11px] leading-[14px] text-[#8a8a94]">
        {
          {
            waiting: "You can join 10 minutes before the call.",
            join: `Check your camera and mic in the lobby before ${call.name.split(" ")[0]} joins.`,
            live: `${call.name.split(" ")[0]} is waiting for you.`,
          }[phase]
        }
      </p>
    </section>
  );
}

export function AgentCard() {
  return (
    <Link
      href="/brands"
      className="flex h-[60px] items-center gap-3 rounded-xl border border-border-default bg-white pr-[19px] pl-[17px] transition-colors hover:bg-surface-subtle"
    >
      <SparkleIcon size={16} className="shrink-0 text-ink" aria-hidden />
      <span className="flex-1 text-[13px] leading-[17px] font-medium text-ink">
        Your AI agent spoke with 2 brands — Zomato and Lenskart
      </span>
      <span className="flex shrink-0 items-center gap-1 text-[13px] font-semibold text-ink">
        View all <CaretRightIcon size={11} aria-hidden />
      </span>
    </Link>
  );
}

function MiniStat({
  icon,
  label,
  value,
  note,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  note: string;
}) {
  return (
    <div className="flex h-[139px] min-w-0 flex-1 flex-col rounded-[14px] border border-border-default bg-white px-3 pt-[11px]">
      <div className="flex items-center gap-2.5 text-text-primary">
        {icon}
        <span className="text-[13px] leading-[17px]">{label}</span>
      </div>
      <p className="mt-2 text-2xl leading-[31px] font-semibold text-ink">
        {value}
      </p>
      <p className="mt-[7px] text-xs leading-4 text-[#8a8a94]">{note}</p>
    </div>
  );
}

/** The three small summary cards above the next call. */
export function SummaryCards() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-4">
        <MiniStat
          icon={<BellIcon size={14} className="shrink-0" aria-hidden />}
          label="Needs your response"
          value="03"
          note="2 from fans · 2 from brands"
        />
        <MiniStat
          icon={<CalendarIcon size={14} className="shrink-0" aria-hidden />}
          label="Upcoming this week"
          value="05"
          note="Next: Today, 4:00 PM"
        />
      </div>
      <div className="flex h-[122px] flex-col rounded-[14px] border border-border-default bg-white px-5 pt-5">
        <p className="flex items-center gap-2 text-[13px] leading-[17px] text-text-primary">
          <WalletIcon size={16} aria-hidden />
          Earned from calls · Oct
        </p>
        <p className="mt-2 text-2xl leading-[31px] font-semibold text-ink">
          ₹24,300
        </p>
        <p className="mt-2 text-xs leading-4 text-[#8a8a94]">+18% vs September</p>
      </div>
    </div>
  );
}

export function BookingLinkCard({ onCopy }: { onCopy: () => void }) {
  return (
    <section className="flex flex-col rounded-[14px] border border-border-default bg-white px-5 pt-[21px] pb-5">
      <h2 className="text-sm leading-[18px] font-semibold text-ink">
        Your booking link
      </h2>
      <p className="mt-[13px] pr-2 text-xs leading-[17px] text-text-secondary">
        One link for everyone — bio, stories, emails, media kit. Fans and brands
        book from the same hours and tell us who they are when booking.
      </p>
      <div className="mt-3 flex h-[46px] items-center gap-2 rounded-[10px] bg-[#f5f6f9] pr-1.5 pl-3">
        <LinkSimpleIcon size={14} className="text-text-secondary" aria-hidden />
        <span className="flex-1 text-[13px] text-text-primary">
          creator.link/aisha
        </span>
        <OutlineButton onClick={onCopy}>Copy</OutlineButton>
      </div>
      <Link
        href="/onboarding/website"
        className="mt-3 flex w-fit items-center gap-1 text-xs leading-4 font-medium text-text-primary hover:text-ink"
      >
        <ArrowUpRightIcon size={11} aria-hidden />
        Preview booking page
      </Link>
    </section>
  );
}

export function Toast({
  children,
  onUndo,
}: {
  children: ReactNode;
  onUndo?: () => void;
}) {
  return (
    <div
      role="status"
      className="fixed inset-x-0 bottom-[33px] z-30 flex justify-center px-4"
    >
      <div className="flex h-10 items-center gap-3 rounded-[10px] bg-[#1a9e58] px-4 text-[13px] leading-4 font-medium text-white shadow-card">
        <CheckIcon size={13} weight="bold" aria-hidden />
        <span>{children}</span>
        {onUndo ? (
          <button
            type="button"
            onClick={onUndo}
            className="font-semibold underline underline-offset-2"
          >
            Undo
          </button>
        ) : null}
      </div>
    </div>
  );
}
