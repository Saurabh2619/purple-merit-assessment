"use client";

import { useEffect, useRef, useState } from "react";
import {
  CaretDownIcon,
  CheckIcon,
  PlusIcon,
  ShieldIcon,
  XIcon,
} from "@phosphor-icons/react";
import {
  TIMES,
  clock,
  hoursLabel,
  listDays,
  overlaps,
  sameHours,
  slotLabel,
  sortSlots,
  type Day,
  type Slot,
  type Week,
} from "@/lib/availability";

function Box({
  checked,
  muted = false,
  size = 20,
}: {
  checked: boolean;
  muted?: boolean;
  size?: number;
}) {
  return (
    <span
      aria-hidden
      style={{ width: size, height: size }}
      className={`flex shrink-0 items-center justify-center rounded-[4px] border-[1.5px] ${
        checked
          ? muted
            ? "border-[#d9d8de] bg-[#f5f5f3] text-[#c9c8ce]"
            : "border-ink bg-ink text-white"
          : "border-[#d9d8de] bg-white"
      }`}
    >
      {checked ? <CheckIcon size={size * 0.6} weight="bold" /> : null}
    </span>
  );
}

const busy = (slots: Slot[], minutes: number) =>
  slots.some(([start, end]) => minutes >= start && minutes <= end);

function TimeSelect({
  label,
  value,
  taken,
  open,
  onOpen,
  onPick,
}: {
  label: string;
  value: number;
  taken: Slot[];
  open: boolean;
  onOpen: () => void;
  onPick: (value: number) => void;
}) {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!open || !list.current) return;
    const index = TIMES.indexOf(value);
    list.current.scrollTop = Math.max(0, (index - 2) * 33);
  }, [open, value]);

  return (
    <div className="relative">
      <button
        type="button"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={onOpen}
        className={`flex h-[34px] w-[91px] items-center justify-between rounded-lg bg-white px-2.5 text-[13px] font-medium text-ink ${
          open ? "border-[1.5px] border-ink" : "border border-border-default"
        }`}
      >
        {clock(value)}
        <CaretDownIcon size={11} className="text-text-tertiary" />
      </button>
      {open ? (
        <div className="absolute top-[78px] left-0 z-20 w-[188px] rounded-[10px] border border-border-default bg-white p-1.5 shadow-[0_8px_24px_rgb(0_0_0/0.12)]">
          <ul
            ref={list}
            role="listbox"
            aria-label={label}
            className="max-h-[198px] overflow-y-auto"
          >
            {TIMES.map((time) => {
              const used = busy(taken, time);
              const picked = time === value;
              return (
                <li key={time}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={picked}
                    disabled={used}
                    onClick={() => onPick(time)}
                    className={`flex h-[33px] w-full items-center justify-between rounded-md px-2.5 text-left text-[13px] ${
                      used
                        ? "text-[#c9c8ce]"
                        : picked
                          ? "bg-[#f0f0f2] font-semibold text-ink"
                          : "text-ink hover:bg-[#f5f6f9]"
                    }`}
                  >
                    {clock(time)}
                    {used ? (
                      <span className="text-[10px] text-[#c9c8ce]">In use</span>
                    ) : picked ? (
                      <CheckIcon size={12} className="text-text-secondary" />
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-px border-t border-border-default pt-1 text-[11px] leading-[14px] text-[#8a8a94]">
            Times already in your hours are greyed out.
          </p>
        </div>
      ) : null}
    </div>
  );
}

function AddRow({
  day,
  onSave,
  onCancel,
}: {
  day: Day;
  onSave: (slot: Slot) => void;
  onCancel: () => void;
}) {
  const lastEnd = day.slots[day.slots.length - 1]?.[1] ?? 480;
  const [start, setStart] = useState(Math.min(Math.max(lastEnd + 60, 540), 1320));
  const [end, setEnd] = useState(Math.min(start + 120, 1410));
  const [menu, setMenu] = useState<"start" | "end" | null>("start");
  const bad = end <= start || overlaps(day.slots, [start, end]);

  return (
    <div
      className="flex w-fit items-center gap-1.5 rounded-[10px] bg-[#f5f6f9] px-1.5 py-1"
      onKeyDown={(event) => {
        if (event.key === "Escape") onCancel();
      }}
    >
      <TimeSelect
        label="Start time"
        value={start}
        taken={day.slots}
        open={menu === "start"}
        onOpen={() => setMenu(menu === "start" ? null : "start")}
        onPick={(value) => {
          setStart(value);
          if (end <= value) setEnd(Math.min(value + 60, 1410));
          setMenu(null);
        }}
      />
      <span className="text-text-tertiary">–</span>
      <TimeSelect
        label="End time"
        value={end}
        taken={day.slots}
        open={menu === "end"}
        onOpen={() => setMenu(menu === "end" ? null : "end")}
        onPick={(value) => {
          setEnd(value);
          setMenu(null);
        }}
      />
      <button
        type="button"
        aria-label="Add these hours"
        disabled={bad}
        onClick={() => onSave([start, end])}
        className="flex size-7 items-center justify-center rounded-md bg-ink text-white disabled:bg-disabled disabled:text-disabled-text"
      >
        <CheckIcon size={13} weight="bold" />
      </button>
      <button
        type="button"
        aria-label="Cancel"
        onClick={onCancel}
        className="flex size-7 items-center justify-center rounded-md border border-border-default bg-white text-text-tertiary hover:text-ink"
      >
        <XIcon size={12} />
      </button>
    </div>
  );
}

function CopyPopover({
  week,
  index,
  onCancel,
  onCopy,
}: {
  week: Week;
  index: number;
  onCancel: () => void;
  onCopy: (targets: number[]) => void;
}) {
  const source = week[index];
  const others = week
    .map((day, at) => ({ day, at }))
    .filter(({ at }) => at !== index);
  const differs = others.filter(({ day }) => !sameHours(day, source));
  const weekdays = differs.filter(({ at, day }) => at < 5 && day.on);
  const [picked, setPicked] = useState<number[]>(() =>
    (weekdays.length ? weekdays : differs.filter(({ day }) => day.on)).map(
      ({ at }) => at,
    ),
  );
  const same = others.filter(({ day }) => sameHours(day, source));
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    box.current?.focus();
  }, []);

  const count = picked.length;
  const action =
    count === 1 ? `Copy to ${week[picked[0]].name}` : `Copy to ${count} days`;

  return (
    <div
      ref={box}
      role="dialog"
      aria-label={`Copy ${source.name}’s hours`}
      tabIndex={-1}
      onKeyDown={(event) => event.key === "Escape" && onCancel()}
      className="absolute top-[84px] right-0 z-20 w-[278px] rounded-xl border border-border-default bg-white px-4 pt-4 pb-4 shadow-[0_8px_28px_rgb(0_0_0/0.14)] outline-none"
    >
      <p className="text-sm leading-[18px] font-semibold text-ink">
        Copy {source.name}’s hours to
      </p>
      <p className="mt-[9px] text-xs leading-4 text-text-tertiary">
        {source.on ? hoursLabel(source.slots) : "Unavailable"}
      </p>
      {same.length >= 2 ? (
        <p className="mt-2.5 mb-0.5 rounded-lg bg-[#f5f6f9] px-2.5 py-2 text-xs leading-4 text-text-primary">
          {listDays(same.map(({ day }) => day.short))} already have these hours —
          nothing to copy there.
        </p>
      ) : null}
      <ul className="mt-[13px] flex flex-col gap-[18px]">
        {others.map(({ day, at }) => {
          const done = sameHours(day, source);
          const on = picked.includes(at);
          return (
            <li key={day.name}>
              <label
                className={`flex items-center gap-2.5 text-[13px] leading-[18px] font-medium ${
                  done ? "text-[#8a8a94]" : "cursor-pointer text-text-primary"
                }`}
              >
                <input
                  type="checkbox"
                  className="peer sr-only"
                  disabled={done}
                  checked={done || on}
                  onChange={() =>
                    setPicked(on ? picked.filter((item) => item !== at) : [...picked, at])
                  }
                />
                <Box checked={done || on} muted={done} size={18} />
                <span className="flex-1">{day.name}</span>
                {done ? (
                  <span className="text-[11px] font-normal text-[#8a8a94]">Same hours</span>
                ) : !day.on ? (
                  <span className="text-[11px] font-normal text-[#8a8a94]">Turns it on</span>
                ) : null}
              </label>
            </li>
          );
        })}
      </ul>
      <p className="mt-3.5 text-[11px] leading-[14px] text-[#8a8a94]">
        Replaces the hours on the days you pick.
      </p>
      <div className="mt-[11px] flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="h-[33px] rounded-lg border border-border-default px-3.5 text-[13px] font-semibold text-ink hover:bg-surface-subtle"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={!count}
          onClick={() => onCopy(picked)}
          className="h-[33px] rounded-lg bg-ink px-3.5 text-[13px] font-semibold text-white hover:bg-ink-hover disabled:bg-disabled disabled:text-disabled-text"
        >
          {count ? action : "Copy"}
        </button>
      </div>
    </div>
  );
}

export function WeekEditor({
  week,
  onChange,
  adding,
  setAdding,
  copying,
  setCopying,
}: {
  week: Week;
  onChange: (week: Week) => void;
  adding: number | null;
  setAdding: (index: number | null) => void;
  copying: number | null;
  setCopying: (index: number | null) => void;
}) {
  const update = (index: number, day: Day) =>
    onChange(week.map((item, at) => (at === index ? day : item)));

  return (
    <section className="rounded-2xl border border-border-default bg-white px-4 pt-[25px] pb-6 sm:px-6">
      <h2 className="text-base leading-5 font-semibold text-ink">Weekly hours</h2>
      <p className="mt-[5px] text-[13px] leading-[18px] text-text-secondary">
        Set when you’re free. Fans and brands book from these hours — you
        approve every request. Brand calls follow your AI agent’s hours while
        it’s on.
      </p>

      <ul className="mt-[17px]">
        {week.map((day, index) => (
          <li
            key={day.name}
            className="relative flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-border-default pt-3 pb-[11px] last:border-b-0 sm:flex-nowrap sm:gap-0"
          >
            <label className={`flex shrink-0 cursor-pointer items-center gap-[15px] sm:w-[151px] ${
                day.on ? "h-[34px]" : "h-[22px]"
              }`}>
              <input
                type="checkbox"
                className="peer sr-only"
                checked={day.on}
                onChange={() =>
                  update(index, {
                    ...day,
                    on: !day.on,
                    slots: !day.on && !day.slots.length ? [[600, 1080]] : day.slots,
                  })
                }
              />
              <span className="rounded-[4px] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink">
                <Box checked={day.on} />
              </span>
              <span
                className={`text-sm leading-[18px] ${
                  day.on ? "font-semibold text-ink" : "text-[#a6a6ad]"
                }`}
              >
                {day.name}
              </span>
            </label>

            <div className="order-last flex w-full min-w-0 flex-col gap-2 sm:order-none sm:w-auto sm:flex-1">
              {day.on ? (
                <div className="flex flex-wrap items-center gap-2">
                  {day.slots.map((slot) => (
                    <span
                      key={slot.join("-")}
                      className="group flex h-[34px] items-center rounded-lg border border-border-default bg-white px-3 text-[13px] font-medium text-ink"
                    >
                      {slotLabel(slot)}
                      <button
                        type="button"
                        aria-label={`Remove ${slotLabel(slot)}`}
                        onClick={() =>
                          update(index, {
                            ...day,
                            slots: day.slots.filter((item) => item !== slot),
                            on: day.slots.length > 1,
                          })
                        }
                        className="-mr-1 ml-1 hidden size-5 items-center justify-center rounded text-text-tertiary group-focus-within:flex group-hover:flex hover:text-ink"
                      >
                        <XIcon size={11} />
                      </button>
                    </span>
                  ))}
                  {adding === index ? null : (
                    <button
                      type="button"
                      aria-label={`Add hours on ${day.name}`}
                      onClick={() => {
                        setCopying(null);
                        setAdding(index);
                      }}
                      className="flex size-[30px] items-center justify-center rounded-lg border border-border-default bg-white text-ink hover:bg-surface-subtle"
                    >
                      <PlusIcon size={10} weight="bold" />
                    </button>
                  )}
                </div>
              ) : (
                <p className="flex h-[22px] items-center text-[13px] text-[#a6a6ad]">
                  Unavailable
                </p>
              )}
              {adding === index ? (
                <AddRow
                  day={day}
                  onCancel={() => setAdding(null)}
                  onSave={(slot) => {
                    update(index, { ...day, slots: sortSlots([...day.slots, slot]) });
                    setAdding(null);
                  }}
                />
              ) : null}
            </div>

            <div className="ml-auto flex h-[22px] shrink-0 items-center sm:ml-0">
              <button
                type="button"
                aria-expanded={copying === index}
                onClick={() => {
                  setAdding(null);
                  setCopying(copying === index ? null : index);
                }}
                className={`text-xs leading-4 ${
                  copying === index
                    ? "font-semibold text-ink"
                    : "text-[#8a8a94] hover:text-ink"
                }`}
              >
                Copy
              </button>
            </div>

            {copying === index ? (
              <CopyPopover
                week={week}
                index={index}
                onCancel={() => setCopying(null)}
                onCopy={(targets) => {
                  onChange(
                    week.map((item, at) =>
                      targets.includes(at)
                        ? { ...item, on: day.on, slots: day.slots.map((slot) => [...slot] as Slot) }
                        : item,
                    ),
                  );
                  setCopying(null);
                }}
              />
            ) : null}
          </li>
        ))}
      </ul>

      <p className="mt-[18px] flex gap-[9px] rounded-[10px] bg-[#f5f6f9] px-4 py-3 text-xs leading-[18px] text-text-primary">
        <ShieldIcon size={13} className="mt-0.5 shrink-0 text-text-secondary" aria-hidden />
        Changes to your hours only apply to new bookings — calls already booked
        won’t change. Every request needs your approval, and unanswered requests
        expire after 48h or 2h before the call.
      </p>
    </section>
  );
}
