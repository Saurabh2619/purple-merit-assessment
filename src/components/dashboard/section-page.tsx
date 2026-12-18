"use client";

import { useState } from "react";
import { CaretDownIcon } from "@phosphor-icons/react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import {
  SECTIONS,
  type Section,
  type SectionKey,
  type SectionRow,
} from "@/lib/sections";

function Switch({ label, initial }: { label: string; initial: boolean }) {
  const [on, setOn] = useState(initial);
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => setOn(!on)}
      className={`flex h-6 w-10 shrink-0 items-center rounded-full p-0.5 transition-colors ${
        on ? "justify-end bg-ink" : "bg-[#d9d8de]"
      }`}
    >
      <span className="size-5 rounded-full bg-white" />
    </button>
  );
}

function RowText({ row }: { row: SectionRow }) {
  return (
    <span className="flex min-w-0 flex-1 flex-col gap-1">
      <span className="text-sm leading-[18px] font-semibold text-ink">
        {row.title}
      </span>
      <span className="text-[13px] leading-4 text-text-secondary">
        {row.detail}
      </span>
      {row.share === undefined ? null : (
        <span className="mt-1.5 block h-1.5 rounded-full bg-[#f0f0f2]" aria-hidden>
          <span
            className="block h-full rounded-full bg-ink"
            style={{ width: `${row.share}%` }}
          />
        </span>
      )}
    </span>
  );
}

function Row({ row }: { row: SectionRow }) {
  const value = row.value ? (
    <span className="shrink-0 text-sm font-medium text-ink">{row.value}</span>
  ) : null;
  const layout = "flex items-center gap-4 px-5 py-4";

  if (row.more) {
    return (
      <details className="group">
        <summary
          className={`${layout} cursor-pointer list-none hover:bg-surface-subtle`}
        >
          <RowText row={row} />
          {value}
          <CaretDownIcon
            size={14}
            className="shrink-0 text-text-tertiary transition-transform group-open:rotate-180"
            aria-hidden
          />
        </summary>
        <p className="max-w-[640px] px-5 pb-5 text-sm leading-[22px] text-text-primary">
          {row.more}
        </p>
      </details>
    );
  }

  return (
    <div className={layout}>
      <RowText row={row} />
      {value}
      {row.toggle === undefined ? null : (
        <Switch label={row.title} initial={row.toggle} />
      )}
    </div>
  );
}

/** Simple pages for the sidebar links that the design does not draw. */
export function SectionPage({ section }: { section: SectionKey }) {
  const page: Section = SECTIONS[section];
  return (
    <DashboardShell active={page.label}>
      <div className="flex max-w-[1180px] flex-col gap-8 px-4 pt-6 pb-12 sm:px-6 lg:px-10 lg:pt-8">
        <header className="flex flex-col gap-1.5">
          <h1 className="text-2xl leading-[31px] font-semibold text-ink">
            {page.title}
          </h1>
          <p className="text-sm leading-[18px] text-text-secondary">
            {page.intro}
          </p>
        </header>
        <ul className="grid gap-4 sm:grid-cols-3">
          {page.stats.map((stat) => (
            <li
              key={stat.label}
              className="flex flex-col rounded-[14px] border border-border-default px-5 py-5"
            >
              <span className="text-[13px] leading-[17px] text-text-primary">
                {stat.label}
              </span>
              <span className="mt-2 text-2xl leading-[31px] font-semibold text-ink">
                {stat.value}
              </span>
              <span className="mt-1.5 text-xs leading-4 text-text-tertiary">
                {stat.note}
              </span>
            </li>
          ))}
        </ul>
        <section>
          <h2 className="text-base leading-5 font-semibold text-ink">
            {page.listTitle}
          </h2>
          <ul className="mt-3 divide-y divide-border-default overflow-hidden rounded-xl border border-border-default">
            {page.rows.map((row) => (
              <li key={row.title}>
                <Row row={row} />
              </li>
            ))}
          </ul>
        </section>
        <p className="text-xs text-text-tertiary">Sample data for this demo.</p>
      </div>
    </DashboardShell>
  );
}
