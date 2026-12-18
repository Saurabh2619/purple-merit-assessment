"use client";

import { CaretDownIcon, XIcon } from "@phosphor-icons/react";
import {
  DEFAULT_RULES,
  RULES,
  type Away,
  type RuleKey,
  type Rules,
} from "@/lib/availability";

export function AwayCard({
  away,
  onRemove,
  onAdd,
}: {
  away: Away[];
  onRemove: (id: string) => void;
  onAdd: () => void;
}) {
  return (
    <section className="rounded-2xl border border-border-default bg-white px-5 pt-[21px] pb-5">
      <h2 className="text-[15px] leading-5 font-semibold text-ink">
        Unavailable days
      </h2>
      <p className="mt-[11px] text-xs leading-4 text-text-secondary">
        No one can book you on these days. If your AI agent is on, it still
        takes brand calls.
      </p>
      <ul className="mt-3 flex flex-col gap-2">
        {away.map((item) => (
          <li
            key={item.id}
            className="flex h-[54px] items-center gap-3.5 rounded-[10px] bg-[#f5f6f9] pr-1.5 pl-3.5"
          >
            <span className="flex w-[41px] flex-col items-center">
              <span className="text-[10px] leading-3 text-text-tertiary uppercase">
                {item.month}
              </span>
              <span className="text-[15px] leading-5 font-semibold whitespace-nowrap text-ink">
                {item.from === item.to ? item.from : `${item.from}–${item.to}`}
              </span>
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-[13px] leading-4 font-semibold text-ink">
                {item.note || "Away"}
              </span>
              <span className="mt-0.5 text-xs leading-4 text-text-tertiary">
                Unavailable all day
              </span>
            </span>
            <button
              type="button"
              aria-label={`Remove ${item.note || "away days"}`}
              onClick={() => onRemove(item.id)}
              className="flex size-6 items-center justify-center rounded-md text-[#8a8a94] hover:bg-white hover:text-ink"
            >
              <XIcon size={13} />
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={onAdd}
        className="mt-[13px] h-[34px] w-full rounded-lg border border-border-default bg-white text-[13px] font-semibold text-ink transition-colors hover:bg-surface-subtle"
      >
        Add unavailable days
      </button>
    </section>
  );
}

export function RulesCard({
  rules,
  onChange,
}: {
  rules: Rules;
  onChange: (rules: Rules) => void;
}) {
  return (
    <section className="rounded-2xl border border-border-default bg-white px-5 pt-[21px] pb-[15px]">
      <h2 className="text-[15px] leading-5 font-semibold text-ink">
        Booking rules
      </h2>
      <p className="mt-3 text-xs leading-4 text-text-secondary">
        Recommended settings — most creators keep these.
      </p>
      <div className="mt-[15px] flex flex-col gap-[15px]">
        {(Object.keys(RULES) as RuleKey[]).map((key) => (
          <label key={key} className="flex items-center justify-between gap-3">
            <span className="text-[13px] leading-4 text-ink">
              {RULES[key].label}
            </span>
            <span className="relative">
              <select
                value={rules[key]}
                onChange={(event) =>
                  onChange({ ...rules, [key]: event.target.value })
                }
                className="h-[30px] cursor-pointer appearance-none rounded-lg bg-[#f5f6f9] pr-7 pl-2.5 text-[13px] font-medium text-ink outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                {RULES[key].options.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
              <CaretDownIcon
                size={10}
                className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-text-tertiary"
              />
            </span>
          </label>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onChange(DEFAULT_RULES)}
        className="mt-[15px] text-xs leading-4 font-semibold text-ink hover:underline"
      >
        Reset to recommended
      </button>
    </section>
  );
}

export function BarterCard() {
  return (
    <section className="rounded-2xl border border-border-default bg-white px-5 pt-[21px] pb-5">
      <h2 className="text-[15px] leading-5 font-semibold text-ink">
        Barter collaborations
      </h2>
      <p className="mt-[11px] text-xs leading-4 text-text-secondary">
        Whether brands can offer you a product-exchange deal instead of a paid
        one — based on your Instagram follower count.
      </p>
      <p className="mt-[11px] flex items-start gap-2 text-[13px] leading-4 font-semibold text-ink lg:-mr-5 lg:whitespace-nowrap">
        <span className="mt-[5px] size-[7px] shrink-0 rounded-full bg-ink" />
        Available to you — under 10,000 Instagram followers
      </p>
      <p className="mt-[11px] text-xs leading-4 text-text-secondary">
        AI never takes a barter call, even if your AI agent is on. You’ll handle
        those yourself.
      </p>
    </section>
  );
}
