import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<"button">;

export function PrimaryButton({ className = "", ...props }: ButtonProps) {
  return (
    <button
      className={`flex h-12 w-full shrink-0 items-center justify-center rounded-lg bg-ink px-6 text-base leading-6 font-semibold text-white transition-colors hover:bg-ink-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:bg-disabled disabled:text-disabled-text ${className}`}
      {...props}
    />
  );
}
