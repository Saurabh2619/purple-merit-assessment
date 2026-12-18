"use client";

import { useEffect, useRef, useState } from "react";
import {
  CalendarIcon,
  CaretLeftIcon,
  CaretRightIcon,
  WarningIcon,
  XIcon,
} from "@phosphor-icons/react";
import { BOOKED, type Away } from "@/lib/availability";

/** The design is set in October 2026, with today on Oct 12. */
const TODAY = new Date(2026, 9, 12);
const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString();
const dayName = (date: Date) =>
  date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

export function AwayDialog({
  away,
  onCancel,
  onAdd,
}: {
  away: Away[];
  onCancel: () => void;
  onAdd: (item: Away) => void;
}) {
  const [month, setMonth] = useState(new Date(2026, 9, 1));
  const [from, setFrom] = useState<Date | null>(new Date(2026, 9, 20));
  const [to, setTo] = useState<Date | null>(new Date(2026, 9, 22));
  const [note, setNote] = useState("Goa shoot");
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    card.current?.focus();
  }, []);

  const taken = (date: Date) =>
    date.getFullYear() === 2026 &&
    away.some(
      (item) =>
        MONTHS.indexOf(item.month) === date.getMonth() &&
        date.getDate() >= item.from &&
        date.getDate() <= item.to,
    );
  const past = (date: Date) => date < TODAY && !sameDay(date, TODAY);

  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const offset = (first.getDay() + 6) % 7;
  const total = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells = [
    ...Array.from({ length: offset }, () => null),
    ...Array.from({ length: total }, (_, index) =>
      new Date(month.getFullYear(), month.getMonth(), index + 1),
    ),
  ];

  function pick(date: Date) {
    if (!from || to) {
      setFrom(date);
      setTo(null);
      return;
    }
    const [a, b] = date < from ? [date, from] : [from, date];
    for (let d = new Date(a); d <= b; d.setDate(d.getDate() + 1)) {
      if (taken(d)) {
        setFrom(date);
        setTo(null);
        return;
      }
    }
    setFrom(a);
    setTo(b);
  }

  const end = to ?? from;
  const days =
    from && end ? Math.round((end.getTime() - from.getTime()) / 86400000) + 1 : 0;
  const inRange = (date: Date) => !!from && !!end && date >= from && date <= end;
  const clashes =
    from && end
      ? BOOKED.filter((call) => {
          const date = new Date(2026, 9, call.day);
          return date >= from && date <= end;
        })
      : [];
  const awayLabel = away
    .map((item) => `${item.month} ${item.from}–${item.to} is already unavailable (${item.note})`)
    .join(" · ");

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/[0.42] px-4"
      onKeyDown={(event) => event.key === "Escape" && onCancel()}
    >
      <div
        ref={card}
        role="dialog"
        aria-modal="true"
        aria-labelledby="away-title"
        tabIndex={-1}
        style={{ marginTop: "max(24px, calc(50dvh - 452px))" }}
        className="relative mx-auto mb-6 flex w-full max-w-[560px] flex-col rounded-3xl bg-white px-5 pt-[27px] pb-7 outline-none sm:px-7"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onCancel}
          className="absolute top-[24px] right-[22px] flex size-7 items-center justify-center rounded-md text-text-secondary hover:bg-[#f5f6f9]"
        >
          <XIcon size={18} />
        </button>
        <h2 id="away-title" className="text-xl leading-7 font-semibold text-ink">
          Add unavailable days
        </h2>
        <p className="mt-[3px] text-[13px] leading-4 text-text-secondary">
          Pick the days you’re not available. No one can book you on these days.
        </p>

        <div className="mt-[19px] rounded-[14px] border border-border-default px-2 pt-3 pb-[17px] sm:px-4">
          <div className="flex items-center justify-between sm:-mx-1.5">
            <button
              type="button"
              aria-label="Previous month"
              onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
              className="flex size-7 items-center justify-center rounded-md text-text-secondary hover:bg-[#f5f6f9]"
            >
              <CaretLeftIcon size={12} />
            </button>
            <p className="text-sm font-semibold text-ink" aria-live="polite">
              {month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </p>
            <button
              type="button"
              aria-label="Next month"
              onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
              className="flex size-7 items-center justify-center rounded-md text-text-secondary hover:bg-[#f5f6f9]"
            >
              <CaretRightIcon size={12} />
            </button>
          </div>
          <div className="mt-px grid grid-cols-7 text-center">
            {WEEKDAYS.map((day) => (
              <span key={day} className="pt-1 pb-[7px] text-[11px] text-[#8a8a94]">
                {day}
              </span>
            ))}
            {cells.map((date, index) =>
              date ? (
                (() => {
                  const off = past(date) || taken(date);
                  const edge =
                    (from && sameDay(date, from)) || (end && sameDay(date, end));
                  const mid = !edge && inRange(date);
                  return (
                    <button
                      key={index}
                      type="button"
                      disabled={off}
                      aria-pressed={inRange(date)}
                      aria-label={dayName(date)}
                      onClick={() => pick(date)}
                      className={`my-[3px] h-9 text-sm font-medium ${
                        off
                          ? taken(date)
                            ? "text-[#a6a6ad]"
                            : "text-[#c9c8ce]"
                          : edge
                            ? `bg-ink font-semibold text-white ${
                                from && sameDay(date, from) ? "rounded-l-lg" : ""
                              } ${end && sameDay(date, end) ? "rounded-r-lg" : ""}`
                            : mid
                              ? "bg-[#e2e0e6] font-semibold text-ink"
                              : "rounded-lg text-ink hover:bg-[#f5f6f9]"
                      }`}
                    >
                      {date.getDate()}
                    </button>
                  );
                })()
              ) : (
                <span key={index} />
              ),
            )}
          </div>
          {awayLabel ? (
            <p className="mt-[3px] text-[11px] leading-[14px] text-[#8a8a94]">
              {awayLabel}
            </p>
          ) : null}
        </div>

        <p className="mt-[18px] flex min-h-9 items-center gap-2 rounded-[10px] bg-[#f5f6f9] px-3 text-[13px] leading-4 font-semibold text-ink">
          <CalendarIcon size={14} className="text-text-secondary" aria-hidden />
          {from && end
            ? days === 1
              ? `${dayName(from)} · 1 day unavailable`
              : `${dayName(from)} – ${dayName(end)} · ${days} days unavailable`
            : "Pick a day or a range"}
        </p>

        <label htmlFor="away-note" className="mt-[18px] text-xs leading-4 font-semibold text-ink">
          Note for yourself (optional)
        </label>
        <input
          id="away-note"
          value={note}
          maxLength={60}
          onChange={(event) => setNote(event.target.value)}
          className="mt-1.5 h-10 rounded-[10px] border border-border-default px-3 text-sm text-ink outline-none focus:border-ink"
        />

        {clashes.length ? (
          <div className="mt-5 rounded-xl bg-[#fff4e5] px-4 pt-3.5 pb-4">
            <p className="flex items-center gap-2 text-[13px] leading-4 font-semibold text-[#c7731a]">
              <WarningIcon size={14} aria-hidden />
              {clashes.length} booked {clashes.length === 1 ? "call falls" : "calls fall"} on
              {clashes.length === 1 ? " this day" : " these days"}
            </p>
            <ul className="mt-2.5 flex flex-col gap-2.5">
              {clashes.map((call) => (
                <li key={call.who} className="flex flex-wrap gap-x-2 text-xs leading-4 text-text-tertiary">
                  <span className="text-[13px] font-semibold text-ink">{call.who}</span>
                  {call.when}
                </li>
              ))}
            </ul>
            <p className="mt-2.5 text-[13px] leading-[19px] text-[#c7731a]">
              These calls stay booked. If you can’t make one, cancel it from
              Upcoming — they’ll get your booking link to pick another time.
            </p>
          </div>
        ) : null}

        <div className="mt-[17px] flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="h-10 w-[85px] rounded-lg border border-border-default bg-white text-sm font-semibold text-ink hover:bg-surface-subtle"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!from}
            onClick={() =>
              from &&
              end &&
              onAdd({
                id: `${from.getTime()}`,
                month: MONTHS[from.getMonth()],
                from: from.getDate(),
                to: end.getMonth() === from.getMonth() ? end.getDate() : from.getDate(),
                note: note.trim(),
              })
            }
            className="h-10 rounded-lg bg-ink px-[18px] text-sm font-semibold text-white hover:bg-ink-hover disabled:bg-disabled disabled:text-disabled-text"
          >
            Add unavailable days
          </button>
        </div>
      </div>
    </div>
  );
}

export function UnsavedDialog({
  reason,
  onDiscard,
  onSave,
  onStay,
}: {
  reason: "leave" | "pricing";
  onDiscard: () => void;
  onSave: () => void;
  onStay: () => void;
}) {
  const save = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    save.current?.focus();
  }, []);

  const leave = reason === "leave";
  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/[0.42] px-4"
      onKeyDown={(event) => event.key === "Escape" && onStay()}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="unsaved-title"
        aria-describedby="unsaved-body"
        style={{ marginTop: "max(24px, calc(50dvh - 107px))" }}
        className="mx-auto mb-6 flex w-full max-w-[440px] flex-col rounded-2xl bg-white px-5 pt-[25px] pb-[23px] sm:px-6"
      >
        <h2 id="unsaved-title" className="text-lg leading-6 font-semibold text-ink">
          Save changes to availability?
        </h2>
        <p id="unsaved-body" className="mt-[13px] text-sm leading-[21px] text-text-secondary">
          {leave
            ? "You changed your weekly hours. If you leave now, these changes won’t be saved."
            : "You changed your weekly hours. Save them before you switch to Pricing, or they’ll be lost."}
        </p>
        <div className="mt-[15px] grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onDiscard}
            className="h-[41px] rounded-lg border border-border-default bg-white text-sm font-semibold text-ink hover:bg-surface-subtle"
          >
            Discard
          </button>
          <button
            ref={save}
            type="button"
            onClick={onSave}
            className="h-[41px] rounded-lg bg-ink text-sm font-semibold text-white hover:bg-ink-hover"
          >
            {leave ? "Save and leave" : "Save availability"}
          </button>
        </div>
        <button
          type="button"
          onClick={onStay}
          className="mx-auto mt-[13px] text-[13px] leading-4 font-semibold text-ink hover:underline"
        >
          {leave ? "Keep editing" : "Stay on Availability"}
        </button>
      </div>
    </div>
  );
}
