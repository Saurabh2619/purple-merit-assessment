"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { ListIcon, XIcon } from "@phosphor-icons/react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { dashboardRedirect } from "@/lib/profile";

/** Desktop: fixed 266px sidebar. Below lg: a top bar with a drawer. */
export function DashboardShell({
  active,
  children,
  overlay,
}: {
  active: string;
  children: ReactNode;
  overlay?: ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  // Review links (?view=) always open, whoever is signed in.
  useEffect(() => {
    const check = () => {
      const reviewing = new URLSearchParams(window.location.search).has("view");
      const target = reviewing ? "" : dashboardRedirect();
      if (target) router.replace(target);
    };
    check();
    // The browser can restore this page after a log out, here or in another tab.
    window.addEventListener("pageshow", check);
    window.addEventListener("storage", check);
    return () => {
      window.removeEventListener("pageshow", check);
      window.removeEventListener("storage", check);
      // Pages stay in memory after leaving, so close the menu on the way out.
      setMenuOpen(false);
    };
  }, [router]);

  return (
    <div className="min-h-dvh bg-white font-sans">
      <div className="fixed inset-y-0 left-0 z-20 hidden lg:block">
        <Sidebar active={active} />
      </div>

      <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-border-default bg-white px-4 lg:hidden">
        <span className="flex items-center gap-2 text-base font-semibold text-ink">
          <span className="size-6 rounded-[6px] bg-ink" aria-hidden />
          Creators.app
        </span>
        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
          className="flex size-10 items-center justify-center rounded-lg text-ink hover:bg-surface-subtle"
        >
          <ListIcon size={22} />
        </button>
      </header>

      {menuOpen ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-black/30"
            onClick={() => setMenuOpen(false)}
          />
          <div
            className="relative h-full w-[266px] max-w-[85vw]"
            onClick={(event) => {
              if ((event.target as Element).closest("a")) setMenuOpen(false);
            }}
          >
            <Sidebar active={active} />
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="absolute top-5 right-3 flex size-8 items-center justify-center rounded-lg text-text-secondary hover:bg-white"
            >
              <XIcon size={18} />
            </button>
          </div>
        </div>
      ) : null}

      <main className="lg:pl-[260px]">{children}</main>
      {overlay}
    </div>
  );
}
