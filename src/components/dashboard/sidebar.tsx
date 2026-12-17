"use client";

import Link from "next/link";
import { useSyncExternalStore, type ComponentType } from "react";
import {
  BookOpenIcon,
  CalendarIcon,
  CaretDownIcon,
  CaretRightIcon,
  CaretUpIcon,
  ChartBarIcon,
  ChatCircleDotsIcon,
  HandshakeIcon,
  HouseIcon,
  ImagesIcon,
  LightningIcon,
  WalletIcon,
  type IconProps,
} from "@phosphor-icons/react";
import { readAccountKey, type Account } from "@/lib/profile";

type NavItem = {
  label: string;
  href: string;
  icon: ComponentType<IconProps>;
  badge?: number;
};

const GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: "Overview",
    items: [
      { label: "Home", href: "/home", icon: HouseIcon },
      { label: "Bookings", href: "/bookings", icon: CalendarIcon },
      { label: "Messages", href: "#", icon: ChatCircleDotsIcon },
      { label: "Analytics", href: "#", icon: ChartBarIcon },
    ],
  },
  {
    title: "Main",
    items: [
      { label: "Brands & Work", href: "#", icon: HandshakeIcon, badge: 3 },
      { label: "DM Automation", href: "#", icon: LightningIcon },
      { label: "Scheduling Posts", href: "#", icon: ImagesIcon },
    ],
  },
  {
    title: "More",
    items: [
      { label: "Wallet & Earnings", href: "#", icon: WalletIcon },
      { label: "Learn & Earn", href: "#", icon: BookOpenIcon },
    ],
  },
];

const noop = () => () => {};

export function Sidebar({ active }: { active: "Home" | "Bookings" }) {
  const key = useSyncExternalStore(noop, readAccountKey, () => "");
  const account: Partial<Account> = key ? JSON.parse(key) : {};
  const username = account.username || "aanya";
  const initials = account.initials || "AK";
  const name = account.name || "Karina Dang";
  const email = account.email || "karinadang.design@gmail.com";

  return (
    <aside className="flex h-full w-full flex-col gap-5 border-r border-[#f0eeeb] bg-[#f5f6f9] px-5 pt-6 pb-6 lg:w-[266px]">
      <Link href="/" className="flex items-center gap-2 px-px">
        <span className="size-6 rounded-[6px] bg-ink" aria-hidden />
        <span className="text-base leading-5 font-semibold text-ink">
          Creators.app
        </span>
      </Link>

      <div className="-mt-[3px] flex flex-col gap-[11px]">
        <p className="text-[11px] leading-[14px] font-medium text-text-tertiary uppercase">
          Your website
        </p>
        <Link
          href="/onboarding/website"
          className="flex h-[55px] items-center gap-2.5 rounded-[10px] border border-border-default bg-white px-3 transition-colors hover:bg-surface-subtle"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#28272d] text-[12px] font-medium text-white">
            {initials}
          </span>
          <span className="min-w-0 flex-1 truncate text-[13px] leading-4 text-text-primary">
            creators.app/{username}
          </span>
          <CaretRightIcon size={14} className="shrink-0 text-text-tertiary" />
        </Link>
      </div>

      <nav aria-label="Dashboard" className="flex flex-col gap-[19px] pt-[11px]">
        {GROUPS.map((group) => (
          <div key={group.title} className="flex flex-col gap-[5px]">
            <p className="px-2.5 text-[11px] leading-[14px] font-medium text-text-tertiary uppercase">
              {group.title}
            </p>
            <ul className="flex flex-col gap-px">
              {group.items.map(({ label, href, icon: Icon, badge }) => {
                const current = label === active;
                return (
                  <li key={label}>
                    <Link
                      href={href}
                      aria-current={current ? "page" : undefined}
                      className={`flex h-11 items-center gap-2.5 rounded-lg border px-2.5 text-base leading-5 text-text-primary transition-colors ${
                        current
                          ? "border-border-default bg-white"
                          : "border-transparent hover:bg-white/70"
                      }`}
                    >
                      <Icon size={16} className="shrink-0 text-text-secondary" />
                      <span className="flex-1">{label}</span>
                      {badge ? (
                        <span className="flex size-[18px] items-center justify-center rounded-full bg-[#e5484d] text-[10px] leading-none font-semibold text-white">
                          {badge}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <button
        type="button"
        className="mt-auto flex h-[62px] items-center gap-2.5 rounded-[10px] border border-border-default bg-white px-3 text-left"
      >
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#28272d] text-[12px] font-medium text-white">
          {name
            .split(" ")
            .map((part) => part[0])
            .join("")
            .slice(0, 2)
            .toUpperCase()}
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="truncate text-[15px] leading-5 text-text-primary">
            {name}
          </span>
          <span className="truncate text-[11px] leading-[14px] text-text-tertiary">
            {email}
          </span>
        </span>
        <span className="flex flex-col text-text-tertiary" aria-hidden>
          <CaretUpIcon size={12} />
          <CaretDownIcon size={12} />
        </span>
      </button>
    </aside>
  );
}
