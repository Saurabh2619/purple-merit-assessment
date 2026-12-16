import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<"button"> & {
  /** Onboarding screens use the lighter label style. */
  label?: "strong" | "medium";
};

export function PrimaryButton({
  className = "",
  label = "strong",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`flex h-12 w-full shrink-0 items-center justify-center rounded-lg bg-ink px-6 text-base leading-6 text-white transition-colors hover:bg-ink-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:bg-disabled disabled:text-disabled-text ${
        label === "strong" ? "font-semibold" : "font-body font-medium"
      } ${className}`}
      {...props}
    />
  );
}
