import type { ReactNode } from "react";
import { LofiLanding } from "@/components/landing/lofi-landing";

type AuthShellProps = {
  children: ReactNode;
  /** Distance from the middle of the screen to the top of the card. */
  offset: number;
  /** The first login step uses a lighter backdrop than the steps after it. */
  backdrop: "light" | "strong";
  cardClassName?: string;
  /** A dialog shown above the card. The card is inert while it is open. */
  dialog?: ReactNode;
};

export function AuthShell({
  children,
  offset,
  backdrop,
  cardClassName = "max-w-[560px] rounded-3xl shadow-card",
  dialog,
}: AuthShellProps) {
  return (
    <div className="relative h-dvh overflow-hidden bg-white">
      <div
        inert
        aria-hidden
        className={`absolute inset-x-0 -top-[22px] ${
          backdrop === "light" ? "blur-[2px]" : "blur-[9px]"
        }`}
      >
        <LofiLanding />
      </div>
      <div
        className={`absolute inset-0 ${
          backdrop === "light" ? "bg-white/80" : "bg-white/50"
        }`}
      />
      <main
        inert={Boolean(dialog)}
        className="absolute inset-0 overflow-y-auto px-4"
      >
        <div
          style={{ marginTop: `max(24px, calc(50dvh - ${offset}px))` }}
          className={`mx-auto mb-6 w-full overflow-hidden border border-border-default bg-white ${cardClassName}`}
        >
          {children}
        </div>
      </main>
      {dialog && (
        <div className="absolute inset-0 overflow-y-auto bg-white/17 px-4">
          {dialog}
        </div>
      )}
    </div>
  );
}
