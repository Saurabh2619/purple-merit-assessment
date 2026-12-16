"use client";

import { useRef, type ClipboardEvent, type KeyboardEvent } from "react";

const LENGTH = 6;

type OtpInputProps = {
  value: string[];
  onChange: (value: string[]) => void;
  invalid?: boolean;
  describedBy?: string;
};

export const emptyOtp = () => Array<string>(LENGTH).fill("");

export function OtpInput({
  value,
  onChange,
  invalid,
  describedBy,
}: OtpInputProps) {
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  function focus(index: number) {
    inputs.current[Math.max(0, Math.min(index, LENGTH - 1))]?.focus();
  }

  function write(index: number, digits: string) {
    const next = [...value];
    [...digits].slice(0, LENGTH - index).forEach((digit, offset) => {
      next[index + offset] = digit;
    });
    onChange(next);
    focus(index + digits.length);
  }

  function handleChange(index: number, raw: string) {
    let digits = raw.replace(/\D/g, "");
    // Typing over a filled box gives "old + new"; keep only the new digit.
    if (digits.length === 2 && value[index]) {
      digits = digits.replace(value[index], "");
    }
    if (digits) write(index, digits);
    else if (!raw) onChange(value.map((d, i) => (i === index ? "" : d)));
  }

  function handleKeyDown(index: number, event: KeyboardEvent) {
    if (event.key === "Backspace" && !value[index] && index > 0) {
      event.preventDefault();
      onChange(value.map((d, i) => (i === index - 1 ? "" : d)));
      focus(index - 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      focus(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      focus(index + 1);
    }
  }

  function handlePaste(event: ClipboardEvent) {
    event.preventDefault();
    const digits = event.clipboardData.getData("text").replace(/\D/g, "");
    if (digits) write(0, digits.slice(0, LENGTH));
  }

  return (
    <div
      role="group"
      aria-label="6-digit verification code"
      aria-describedby={describedBy}
      className="flex justify-between gap-2"
      onPaste={handlePaste}
    >
      {value.map((digit, index) => (
        <input
          key={index}
          ref={(node) => {
            inputs.current[index] = node;
          }}
          value={digit}
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          autoFocus={index === 0 && !digit}
          aria-label={`Digit ${index + 1}`}
          aria-invalid={invalid || undefined}
          onFocus={(event) => event.target.select()}
          onChange={(event) => handleChange(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          className={`h-14 w-full max-w-14 min-w-0 rounded-lg bg-white text-center text-xl font-medium outline-none ring-inset ${
            invalid
              ? "text-danger ring-[1.5px] ring-danger"
              : "text-text-primary ring-1 ring-border-default focus:ring-[1.5px] focus:ring-ink"
          }`}
        />
      ))}
    </div>
  );
}
