import type { ReactNode } from "react";
import { LandingPage } from "@/components/landing/landing-page";

type AuthShellProps = {
  children: ReactNode;
  /** Distance from the middle of the screen to the top of the card. */
  offset: number;
  /** The first step uses a lighter backdrop than the steps after it. */
  backdrop: "light" | "strong";
};

export function AuthShell({ children, offset, backdrop }: AuthShellProps) {
  return (
    <div className="relative h-dvh overflow-hidden bg-white">
      <div
        inert
        aria-hidden
        className={`absolute inset-x-0 -top-[22px] ${
          backdrop === "light" ? "blur-[2px]" : "blur-[8px]"
        }`}
      >
        <LandingPage />
      </div>
      <div
        className={`absolute inset-0 ${
          backdrop === "light" ? "bg-white/80" : "bg-white/50"
        }`}
      />
      <main className="absolute inset-0 overflow-y-auto px-4">
        <div
          style={{ marginTop: `max(24px, calc(50dvh - ${offset}px))` }}
          className="mx-auto mb-6 w-full max-w-[560px] overflow-hidden rounded-3xl border border-border-default bg-white shadow-card"
        >
          {children}
        </div>
      </main>
    </div>
  );
}
