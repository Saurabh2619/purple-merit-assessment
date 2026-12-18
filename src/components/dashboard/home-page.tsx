"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { VideoCameraIcon, XIcon } from "@phosphor-icons/react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { KindIcon, Letter } from "@/components/bookings/parts";
import { REQUESTS, UPCOMING, rupees } from "@/lib/bookings";
import { readProfile } from "@/lib/profile";

const noop = () => () => {};

function Bar({ width, strong = false }: { width: number; strong?: boolean }) {
  return (
    <span
      style={{ width }}
      className={`block h-2 max-w-full rounded-full ${strong ? "bg-[#dcd8d2]" : "bg-[#e9e8ec]"}`}
    />
  );
}

function Skeleton() {
  return (
    <div aria-hidden className="mt-[33px] flex flex-col gap-[25px]">
      <div className="grid grid-cols-2 gap-[17px] xl:grid-cols-4">
        {[0, 1, 2, 3].map((item) => (
          <div
            key={item}
            className="flex h-[109px] min-w-0 flex-col gap-[11px] rounded-[14px] border border-border-default px-5 pt-[21px]"
          >
            <Bar width={90} strong />
            <span className="block h-[21px] w-[60px] rounded-md bg-[#e9e8ec]" />
          </div>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {[0, 1].map((item) => (
          <div
            key={item}
            className="flex h-[378px] min-w-0 flex-col gap-[14px] rounded-[14px] border border-border-default px-5 pt-[21px]"
          >
            <Bar width={320} strong />
            {[220, 320, 220, 320, 220].map((width, index) => (
              <Bar key={index} width={width} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const STATS = [
  { label: "Earned in Oct", value: "₹24,300", href: "/wallet" },
  { label: "Call requests", value: String(REQUESTS.length), href: "/bookings" },
  { label: "Upcoming calls", value: String(UPCOMING.length), href: "/bookings" },
  { label: "Page visits", value: "1,284", href: "/analytics" },
];

const LISTS = [
  {
    title: "Needs your response",
    rows: REQUESTS.map((item) => ({ ...item, when: `${item.day} · ${item.time}` })),
  },
  {
    title: "Upcoming calls",
    rows: UPCOMING.map((item) => ({
      ...item,
      when: `${item.today ? "Today" : `${item.dayLabel}, Oct ${item.date}`} · ${item.time}`,
    })),
  },
];

function Summary() {
  return (
    <div className="mt-[33px] flex flex-col gap-[25px]">
      <ul className="grid grid-cols-2 gap-[17px] xl:grid-cols-4">
        {STATS.map((stat) => (
          <li key={stat.label} className="min-w-0">
            <Link
              href={stat.href}
              className="flex h-[109px] flex-col justify-center gap-2 rounded-[14px] border border-border-default px-5 transition-colors hover:bg-surface-subtle"
            >
              <span className="text-[13px] leading-[17px] text-text-secondary">
                {stat.label}
              </span>
              <span className="text-2xl leading-[31px] font-semibold text-ink">
                {stat.value}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="grid items-start gap-4 md:grid-cols-2">
        {LISTS.map((list) => (
          <section
            key={list.title}
            className="min-w-0 rounded-[14px] border border-border-default px-5 pt-5 pb-2"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[15px] leading-5 font-semibold text-ink">
                {list.title}
              </h2>
              <Link
                href="/bookings"
                className="text-[13px] font-medium text-text-secondary hover:text-ink"
              >
                View all
              </Link>
            </div>
            <ul className="mt-2 divide-y divide-border-default">
              {list.rows.map((row) => (
                <li key={row.id} className="flex items-center gap-3 py-3.5">
                  <Letter name={row.name} size={32} className="text-xs" />
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="text-sm leading-[18px] font-semibold text-ink">
                      {row.name}
                    </span>
                    <span className="flex items-center gap-1.5 text-[13px] leading-4 text-text-secondary">
                      <KindIcon kind={row.kind} size={13} />
                      <span className="truncate">{row.when}</span>
                    </span>
                  </span>
                  <span className="text-sm font-medium text-ink">
                    {rupees(row.price)}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

type Alert = "reminder" | "live";

function CallAlert({
  kind,
  onClose,
  onSnooze,
}: {
  kind: Alert;
  onClose: () => void;
  onSnooze: () => void;
}) {
  const live = kind === "live";
  return (
    <div
      role="alert"
      className="fixed top-[72px] right-4 left-4 z-30 rounded-[14px] border border-border-default bg-white px-[17px] pt-[17px] pb-[17px] shadow-[0_8px_28px_rgb(0_0_0/0.12)] sm:left-auto sm:w-[358px] lg:top-6 lg:right-[26px]"
    >
      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={onClose}
        className="absolute top-[17px] right-[15px] flex size-6 items-center justify-center rounded-md text-text-tertiary hover:bg-[#f5f6f9]"
      >
        <XIcon size={14} />
      </button>
      <div className="flex gap-3 pr-6">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#f5f6f9] text-base font-medium text-ink">
          K
        </span>
        <div className="flex flex-col">
          {live ? (
            <p className="flex items-center gap-1.5 text-[11px] leading-[14px] font-semibold text-[#e5484d] uppercase">
              <span className="size-[7px] rounded-full bg-[#e5484d]" />
              Live now
            </p>
          ) : (
            <p className="text-[10px] leading-[13px] font-semibold tracking-[0.5px] text-text-tertiary uppercase">
              Starts in 10 min
            </p>
          )}
          <p className="mt-[5px] text-[15px] leading-5 font-semibold text-ink">
            {live
              ? "Kabir is waiting — your call has started"
              : "Your call with Kabir is coming up"}
          </p>
          <p className="mt-[3px] text-xs leading-4 text-text-tertiary">
            Kabir Singh · Video · 30 min
          </p>
        </div>
      </div>
      <div className="mt-[14px] grid grid-cols-[159fr_157fr] gap-[9px]">
        <button
          type="button"
          onClick={live ? onClose : onSnooze}
          className="h-[33px] rounded-lg border border-border-default bg-white text-[13px] font-semibold text-ink transition-colors hover:bg-surface-subtle"
        >
          {live ? "Dismiss" : "Remind me in 5 min"}
        </button>
        <Link
          href="/bookings?view=live"
          className={`flex h-[33px] items-center justify-center gap-2 rounded-lg text-[13px] font-semibold text-white transition-colors ${
            live
              ? "bg-[#e5484d] hover:bg-[#d93d42]"
              : "bg-ink hover:bg-ink-hover"
          }`}
        >
          <VideoCameraIcon size={13} aria-hidden />
          {live ? "Join now" : "Open lobby"}
        </Link>
      </div>
    </div>
  );
}

export function HomePage() {
  const router = useRouter();
  const view = useSearchParams().get("view");
  const [alert, setAlert] = useState<Alert | null>(
    view === "live" ? "live" : view === "reminder" ? "reminder" : null,
  );
  const firstName = useSyncExternalStore(
    noop,
    () => readProfile().firstName || "Aanya",
    () => "Aanya",
  );

  return (
    <DashboardShell
      active="Home"
      overlay={
        alert ? (
          <CallAlert
            kind={alert}
            onClose={() => {
              setAlert(null);
              router.replace("/home");
            }}
            onSnooze={() => {
              setAlert(null);
              window.setTimeout(() => setAlert("live"), 5000);
            }}
          />
        ) : null
      }
    >
      <div className="px-4 pt-6 pb-12 sm:px-6 lg:pt-[33px] lg:pr-10 lg:pl-[41px]">
        <h1 className="text-2xl leading-[31px] font-semibold text-ink">
          Good afternoon, {firstName}
        </h1>
        <p className="mt-[17px] text-sm leading-[18px] text-text-secondary">
          Here’s what’s happening with your page today.
        </p>
        {/* The design draws this page as a skeleton behind the call alerts. */}
        {view ? <Skeleton /> : <Summary />}
        {alert ? null : (
          <p className="mt-6 text-[13px] text-text-tertiary">
            Demo: see the{" "}
            <Link href="/home?view=reminder" className="underline">
              10-minute reminder
            </Link>{" "}
            or the{" "}
            <Link href="/home?view=live" className="underline">
              call-started alert
            </Link>
            .
          </p>
        )}
      </div>
    </DashboardShell>
  );
}
