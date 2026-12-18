"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentType,
} from "react";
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
import { endSession } from "@/lib/mock-auth";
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
      { label: "Messages", href: "/messages", icon: ChatCircleDotsIcon },
      { label: "Analytics", href: "/analytics", icon: ChartBarIcon },
    ],
  },
  {
    title: "Main",
    items: [
      { label: "Brands & Work", href: "/brands", icon: HandshakeIcon, badge: 3 },
      { label: "DM Automation", href: "/automation", icon: LightningIcon },
      { label: "Scheduling Posts", href: "/posts", icon: ImagesIcon },
    ],
  },
  {
    title: "More",
    items: [
      { label: "Wallet & Earnings", href: "/wallet", icon: WalletIcon },
      { label: "Learn & Earn", href: "/learn", icon: BookOpenIcon },
    ],
  },
];

const noop = () => () => {};

export function Sidebar({ active }: { active: string }) {
  const key = useSyncExternalStore(noop, readAccountKey, () => "");
  const account: Partial<Account> = key ? JSON.parse(key) : {};
  // Nobody signed in: the demo creator from the design.
  const username = account.username || "aanya";
  const initials = account.initials || "AK";
  const name = account.name || "Karina Dang";
  const email = account.email || "karinadang.design@gmail.com";

  return (
    <aside className="flex h-full w-full flex-col border-r border-[#f0eeeb] bg-[#f5f6f9] px-[21px] pt-[25px] pb-[25px] short:pt-5 short:pb-4 lg:w-[266px]">
      <Link href="/" className="flex shrink-0 items-center gap-2">
        <span className="size-6 rounded-[6px] bg-ink" aria-hidden />
        <span className="text-base leading-5 font-semibold text-ink">
          Creators.app
        </span>
      </Link>

      <div className="mt-[23px] flex shrink-0 flex-col gap-[14px] short:mt-4 short:gap-2">
        <p className="text-xs leading-[17px] text-text-tertiary uppercase">
          Your website
        </p>
        <Link
          href="/onboarding/website"
          className="flex h-[55px] items-center gap-2.5 rounded-[10px] border border-border-default bg-white px-3 transition-colors hover:bg-surface-subtle"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#28272d] text-[11px] font-medium text-white">
            {initials}
          </span>
          <span className="min-w-0 flex-1 truncate text-[13px] leading-4 font-medium text-text-primary">
            creators.app/{username}
          </span>
          <CaretRightIcon size={14} className="shrink-0 text-text-tertiary" />
        </Link>
      </div>

      <nav aria-label="Dashboard" className="mt-6 flex min-h-0 flex-1 flex-col gap-[23px] overflow-y-auto [scrollbar-width:none] short:mt-4 short:gap-3">
        {GROUPS.map((group) => (
          <div key={group.title} className="flex flex-col gap-2 short:gap-1">
            <p className="px-2.5 text-xs leading-[17px] text-text-tertiary uppercase">
              {group.title}
            </p>
            <ul className="flex flex-col gap-0.5">
              {group.items.map(({ label, href, icon: Icon, badge }) => {
                const current = label === active;
                return (
                  <li key={label}>
                    <Link
                      href={href}
                      aria-current={current ? "page" : undefined}
                      className={`flex items-center gap-2.5 rounded-lg px-2.5 text-base leading-5 text-text-primary transition-colors ${
                        current
                          ? "h-11 border border-border-default bg-white short:h-[34px]"
                          : "h-[42px] hover:bg-white/70 short:h-[34px]"
                      }`}
                    >
                      <Icon size={16} className="shrink-0 text-text-secondary" />
                      <span className="flex-1">{label}</span>
                      {badge ? (
                        <span className="flex size-[18px] items-center justify-center rounded-full bg-[#e5484d] text-[11px] leading-none font-medium text-white">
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

      <AccountMenu name={name} email={email} />
    </aside>
  );
}

function AccountMenu({ name, email }: { name: string; email: string }) {
  const router = useRouter();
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

  useEffect(() => () => setOpen(false), []);

  const item =
    "rounded-md px-3 py-2 text-left text-[13px] hover:bg-[#f5f6f9]";

  return (
    <div
      ref={box}
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
      className="relative mt-4 shrink-0 short:mt-2"
    >
      {open ? (
        <div className="absolute inset-x-0 bottom-[calc(100%+6px)] z-10 flex flex-col rounded-[10px] border border-border-default bg-white p-1 shadow-card">
          <Link href="/onboarding/profile" className={`${item} text-text-primary`}>
            Edit profile
          </Link>
          <button
            type="button"
            onClick={() => {
              endSession();
              router.replace("/login");
            }}
            className={`${item} text-danger`}
          >
            Log out
          </button>
        </div>
      ) : null}
      <button
        type="button"
        aria-label={`Account menu for ${name}`}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex h-[63px] w-full items-center gap-2.5 rounded-[10px] border border-border-default bg-white px-3 text-left"
      >
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#28272d] text-[11px] font-medium text-white">
          {name
            .split(" ")
            .map((part) => part[0])
            .join("")
            .slice(0, 2)
            .toUpperCase()}
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-1.5">
          <span className="truncate text-sm leading-5 font-medium text-text-primary">
            {name}
          </span>
          <span className="overflow-hidden text-[11px] leading-[14px] whitespace-nowrap text-text-tertiary">
            {email}
          </span>
        </span>
        <span className="flex flex-col gap-1 text-text-tertiary" aria-hidden>
          <CaretUpIcon size={14} />
          <CaretDownIcon size={14} />
        </span>
      </button>
    </div>
  );
}
