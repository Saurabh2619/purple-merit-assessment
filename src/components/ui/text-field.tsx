"use client";

import { useState, type ComponentProps } from "react";
import { EyeIcon, WarningIcon } from "@phosphor-icons/react";

type TextFieldProps = ComponentProps<"input"> & {
  invalid?: boolean;
  /** Start a password field with its text showing. */
  defaultVisible?: boolean;
};

export function TextField({
  invalid,
  defaultVisible = false,
  type = "text",
  className = "",
  ...props
}: TextFieldProps) {
  const [visible, setVisible] = useState(defaultVisible);
  const isPassword = type === "password";

  return (
    <div
      className={`flex h-14 w-full shrink-0 items-center gap-3 rounded-lg bg-white px-4 ring-inset ${
        invalid
          ? "ring-[1.5px] ring-danger"
          : "ring-1 ring-border-default focus-within:ring-[1.5px] focus-within:ring-ink"
      } ${className}`}
    >
      <input
        type={isPassword && visible ? "text" : type}
        aria-invalid={invalid || undefined}
        className="h-full min-w-0 flex-1 bg-transparent text-base leading-6 text-text-primary outline-none placeholder:text-text-secondary"
        {...props}
      />
      {isPassword && (
        <button
          type="button"
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible((value) => !value)}
          className="shrink-0 rounded text-text-primary focus-visible:outline-2 focus-visible:outline-ink"
        >
          <EyeIcon size={20} />
        </button>
      )}
    </div>
  );
}

export function FieldError({ id, children }: { id: string; children: string }) {
  return (
    <p
      id={id}
      role="alert"
      className="flex items-start gap-1.5 font-body text-xs leading-[15px] text-danger sm:whitespace-nowrap"
    >
      <WarningIcon
        size={14}
        className="shrink-0 text-text-secondary"
        aria-hidden
      />
      {children}
    </p>
  );
}
