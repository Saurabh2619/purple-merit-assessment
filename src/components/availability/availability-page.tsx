"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  CalendarIcon,
  CaretDownIcon,
  CurrencyCircleDollarIcon,
  GlobeIcon,
} from "@phosphor-icons/react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Toast } from "@/components/bookings/parts";
import { WeekEditor } from "@/components/availability/week-editor";
import { AwayCard, BarterCard, RulesCard } from "@/components/availability/side-cards";
import { AwayDialog, UnsavedDialog } from "@/components/availability/dialogs";
import {
  DEFAULT_RULES,
  INITIAL_AWAY,
  INITIAL_WEEK,
  type Away,
  type Rules,
  type Slot,
  type Week,
} from "@/lib/availability";
import { readProfile } from "@/lib/profile";

const STORE = "creators.availability";
const noop = () => () => {};
const h = (hours: number) => hours * 60;

type Saved = { week: Week; rules: Rules; away: Away[] };

function withSlots(changes: Record<number, Slot[]>): Week {
  return INITIAL_WEEK.map((day, index) =>
    changes[index] ? { ...day, slots: changes[index] } : day,
  );
}

const WORKWEEK: Slot[] = [[h(10), h(13)], [h(15), h(18)]];

/** Review views (?view=): add, copy, copy-full, saving, saved, unavailable, leave, switch. */
function startFrom(view: string | null): { week: Week; base: Week } {
  if (view === "copy-full") {
    const week = withSlots({ 1: WORKWEEK, 2: WORKWEEK, 3: WORKWEEK, 4: WORKWEEK });
    return { week, base: INITIAL_WEEK };
  }
  if (view === "saving" || view === "saved") {
    const week = withSlots({ 2: [[h(10), h(14)]], 3: [[h(11), h(13)]] });
    return { week, base: view === "saved" ? week : INITIAL_WEEK };
  }
  if (view === "leave" || view === "switch") {
    return { week: withSlots({ 2: [[h(10), h(14)]] }), base: INITIAL_WEEK };
  }
  return { week: INITIAL_WEEK, base: INITIAL_WEEK };
}

function readSaved(): Saved | null {
  try {
    const raw = localStorage.getItem(STORE);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function PricingPanel() {
  const rows = [
    { label: "Video call", length: "30 min", price: 1500 },
    { label: "Voice call", length: "15 min", price: 800 },
  ];
  return (
    <section className="rounded-2xl border border-border-default bg-white px-[25px] pt-[25px] pb-6">
      <h2 className="text-base leading-5 font-semibold text-ink">Call prices</h2>
      <p className="mt-[7px] text-[13px] leading-[18px] text-text-secondary">
        What fans pay to book you. Brands agree a price with you or your AI
        agent.
      </p>
      <ul className="mt-4 flex flex-col">
        {rows.map((row) => (
          <li
            key={row.label}
            className="flex items-center justify-between border-b border-border-default py-3 last:border-b-0"
          >
            <span className="flex flex-col">
              <span className="text-sm font-semibold text-ink">{row.label}</span>
              <span className="text-xs text-text-tertiary">{row.length}</span>
            </span>
            <label className="flex h-[34px] items-center gap-1 rounded-lg border border-border-default px-3 text-sm font-medium text-ink">
              ₹
              <input
                aria-label={`${row.label} price`}
                defaultValue={row.price}
                inputMode="numeric"
                className="w-16 outline-none"
              />
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}

function BookingLink({ handle }: { handle: string }) {
  const [copied, setCopied] = useState(false);
  const link = `creator.link/${handle}`;
  return (
    <div className="fixed right-4 bottom-4 z-20 flex h-[50px] items-center gap-2 rounded-full border border-border-default bg-white pr-[7px] pl-4 shadow-[0_6px_20px_rgb(0_0_0/0.1)] lg:right-[34px] lg:bottom-[26px]">
      <GlobeIcon size={15} className="text-text-secondary" aria-hidden />
      <span className="mr-1.5 ml-1 hidden flex-col sm:flex">
        <span className="text-[11px] leading-[13px] text-text-tertiary">
          Your booking page
        </span>
        <span className="text-[13px] leading-4 font-semibold text-ink">{link}</span>
      </span>
      <button
        type="button"
        onClick={() => {
          navigator.clipboard?.writeText(`https://${link}`).catch(() => {});
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1800);
        }}
        className="h-9 rounded-full border border-border-default px-3.5 text-[13px] font-semibold text-ink hover:bg-surface-subtle"
      >
        {copied ? "Copied" : "Copy"}
      </button>
      <Link
        href="/onboarding/website"
        className="flex h-9 items-center gap-1.5 rounded-full bg-ink pr-[15px] pl-3.5 text-[13px] font-semibold text-white hover:bg-ink-hover"
      >
        <ArrowUpRightIcon size={12} aria-hidden />
        Open
      </Link>
    </div>
  );
}

export function AvailabilityPage() {
  const router = useRouter();
  const params = useSearchParams();
  const view = params.get("view");
  const manage =
    params.get("mode") === "manage" ||
    ["unavailable", "leave", "switch"].includes(view ?? "");
  const start = startFrom(view);

  const [week, setWeek] = useState<Week>(start.week);
  const [base, setBase] = useState<Week>(start.base);
  const [rules, setRules] = useState<Rules>(DEFAULT_RULES);
  const [away, setAway] = useState<Away[]>(INITIAL_AWAY);
  const [adding, setAdding] = useState<number | null>(view === "add" ? 0 : null);
  const [copying, setCopying] = useState<number | null>(
    view === "copy" ? 0 : view === "copy-full" ? 1 : null,
  );
  const [awayOpen, setAwayOpen] = useState(view === "unavailable");
  const [saving, setSaving] = useState(view === "saving");
  const [toast, setToast] = useState(view === "saved");
  const [tab, setTab] = useState<"availability" | "pricing">("availability");
  const [guard, setGuard] = useState<
    { reason: "leave"; href: string } | { reason: "pricing" } | null
  >(
    view === "leave"
      ? { reason: "leave", href: "/bookings" }
      : view === "switch"
        ? { reason: "pricing" }
        : null,
  );
  const loaded = useRef(false);

  const handle = useSyncExternalStore(
    noop,
    () => readProfile().username || "aisha",
    () => "aisha",
  );

  // A creator who saved before gets their own hours back (plain visits only).
  useEffect(() => {
    if (loaded.current || view) return;
    loaded.current = true;
    const saved = readSaved();
    if (!saved) return;
    /* eslint-disable react-hooks/set-state-in-effect -- one-time restore from localStorage */
    setWeek(saved.week);
    setBase(saved.week);
    setRules(saved.rules);
    setAway(saved.away);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [view]);

  const dirty = JSON.stringify(week) !== JSON.stringify(base);
  const editing = adding !== null || copying !== null;
  const dirtyRef = useRef(dirty);
  useEffect(() => {
    dirtyRef.current = dirty && !saving;
  }, [dirty, saving]);

  // Ask before leaving with unsaved hours: links inside the app and the tab itself.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!dirtyRef.current || event.defaultPrevented) return;
      const anchor = (event.target as HTMLElement).closest("a");
      const href = anchor?.getAttribute("href");
      if (!anchor || !href || !href.startsWith("/") || anchor.target) return;
      event.preventDefault();
      event.stopPropagation();
      setGuard({ reason: "leave", href });
    };
    const onUnload = (event: BeforeUnloadEvent) => {
      if (dirtyRef.current) event.preventDefault();
    };
    document.addEventListener("click", onClick, true);
    window.addEventListener("beforeunload", onUnload);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("beforeunload", onUnload);
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(false), 5000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function persist(nextWeek = week, nextRules = rules, nextAway = away) {
    try {
      localStorage.setItem(
        STORE,
        JSON.stringify({ week: nextWeek, rules: nextRules, away: nextAway }),
      );
    } catch {
      // Storage may be unavailable; the page still works for this visit.
    }
  }

  function save(then?: () => void) {
    setSaving(true);
    setAdding(null);
    setCopying(null);
    window.setTimeout(() => {
      persist();
      setBase(week);
      setSaving(false);
      setToast(true);
      then?.();
    }, 900);
  }

  // The "saving" review view finishes like a real save.
  useEffect(() => {
    if (view !== "saving") return;
    const timer = window.setTimeout(() => {
      setBase(week);
      setSaving(false);
      setToast(true);
    }, 1500);
    return () => window.clearTimeout(timer);
    // Runs once for the review view only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function changeWeek(next: Week) {
    setWeek(next);
    setToast(false);
  }

  const title = manage ? "Availability & pricing" : "Availability";

  return (
    <DashboardShell
      active="Bookings"
      overlay={
        <>
          <BookingLink handle={handle} />
          {awayOpen ? (
            <AwayDialog
              away={away}
              onCancel={() => setAwayOpen(false)}
              onAdd={(item) => {
                const next = [...away, item];
                setAway(next);
                persist(base, rules, next);
                setAwayOpen(false);
              }}
            />
          ) : null}
          {guard ? (
            <UnsavedDialog
              reason={guard.reason}
              onStay={() => setGuard(null)}
              onDiscard={() => {
                setWeek(base);
                setGuard(null);
                if (guard.reason === "leave") router.push(guard.href);
                else setTab("pricing");
              }}
              onSave={() => {
                const next = guard;
                setGuard(null);
                save(() => {
                  if (next.reason === "leave") router.push(next.href);
                  else setTab("pricing");
                });
              }}
            />
          ) : null}
          {toast ? (
            <Toast>Availability saved · Your booked calls stay as they are</Toast>
          ) : null}
        </>
      }
    >
      <div className="flex flex-col px-4 pt-6 pb-28 sm:px-6 lg:pt-[29px] lg:pr-10 lg:pl-[41px]">
        <Link
          href="/bookings"
          className="flex w-fit items-center gap-1.5 text-[13px] leading-4 font-medium text-text-secondary hover:text-ink"
        >
          <ArrowLeftIcon size={13} aria-hidden />
          Bookings
        </Link>

        <header className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-[7px]">
            <h1 className="text-2xl leading-[31px] font-semibold text-ink">{title}</h1>
            <p className="text-sm leading-[18px] text-text-secondary">
              Set when people can book you, and what your calls cost.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-[13px] sm:mt-2">
            <label className="relative">
              <span className="sr-only">Time zone</span>
              <GlobeIcon
                size={14}
                className="pointer-events-none absolute top-1/2 left-[15px] -translate-y-1/2 text-text-secondary"
              />
              <select
                defaultValue="Asia/Kolkata (IST)"
                className="h-[39px] w-[184px] cursor-pointer appearance-none rounded-[10px] border border-border-default bg-white pr-8 pl-[35px] text-sm font-medium text-ink outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                <option>Asia/Kolkata (IST)</option>
                <option>Asia/Dubai (GST)</option>
                <option>Europe/London (GMT)</option>
                <option>America/New_York (ET)</option>
              </select>
              <CaretDownIcon
                size={11}
                className="pointer-events-none absolute top-1/2 right-[15px] -translate-y-1/2 text-text-tertiary"
              />
            </label>
            <button
              type="button"
              disabled={!(dirty || editing) || saving}
              aria-busy={saving}
              onClick={() => save()}
              className={`h-[39px] rounded-[10px] px-[18px] text-sm font-semibold whitespace-nowrap transition-colors ${
                saving
                  ? "bg-[#2b2a33] text-white"
                  : dirty || editing
                    ? "bg-ink text-white hover:bg-ink-hover"
                    : "bg-[#ececec] text-[#a6a6ad]"
              }`}
            >
              {saving ? "Saving…" : "Save availability"}
            </button>
          </div>
        </header>

        {manage ? (
          <div
            role="tablist"
            aria-label="Settings"
            className="mt-[31px] flex w-fit gap-1 rounded-xl border border-border-default p-1"
          >
            {(
              [
                ["availability", "Availability", CalendarIcon],
                ["pricing", "Pricing", CurrencyCircleDollarIcon],
              ] as const
            ).map(([key, label, Icon]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={tab === key}
                onClick={() => {
                  if (key === tab) return;
                  if (key === "pricing" && dirty) setGuard({ reason: "pricing" });
                  else setTab(key);
                }}
                className={`flex h-[34px] items-center gap-2 rounded-lg px-[18px] text-sm font-medium transition-colors ${
                  tab === key ? "bg-ink text-white" : "text-text-secondary hover:text-ink"
                }`}
              >
                <Icon size={14} aria-hidden />
                {label}
              </button>
            ))}
          </div>
        ) : null}

        <div
          className={`flex flex-col gap-6 lg:flex-row lg:items-start ${
            manage ? "mt-6" : "mt-[23px]"
          }`}
        >
          <div className="min-w-0 flex-1 lg:max-w-[715px]">
            {tab === "pricing" ? (
              <PricingPanel />
            ) : (
              <WeekEditor
                week={week}
                onChange={changeWeek}
                adding={adding}
                setAdding={setAdding}
                copying={copying}
                setCopying={setCopying}
              />
            )}
          </div>
          <aside className="flex flex-col gap-[17px] lg:w-[359px] lg:shrink-0">
            <AwayCard
              away={away}
              onAdd={() => setAwayOpen(true)}
              onRemove={(id) => {
                const next = away.filter((item) => item.id !== id);
                setAway(next);
                persist(base, rules, next);
              }}
            />
            <RulesCard
              rules={rules}
              onChange={(next) => {
                setRules(next);
                persist(base, next, away);
              }}
            />
            {manage || view ? null : <BarterCard />}
          </aside>
        </div>
      </div>
    </DashboardShell>
  );
}
