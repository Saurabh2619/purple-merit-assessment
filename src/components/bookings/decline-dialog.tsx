"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, WalletIcon, XIcon } from "@phosphor-icons/react";
import { DECLINE_REASONS, rupees, type CallRequest } from "@/lib/bookings";

const LIMIT = 300;

export function DeclineDialog({
  request,
  onCancel,
  onConfirm,
}: {
  request: CallRequest;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const [reason, setReason] = useState(DECLINE_REASONS[0]);
  const [message, setMessage] = useState("");
  const [sendLink, setSendLink] = useState(true);
  const box = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    box.current?.focus();
  }, []);

  const first = request.firstName;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/[0.42] px-4"
      onKeyDown={(event) => event.key === "Escape" && onCancel()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="decline-title"
        style={{ marginTop: "max(24px, calc(50dvh - 271px))" }}
        className="relative mx-auto mb-6 flex w-full max-w-[560px] flex-col rounded-[20px] bg-white px-5 pt-[27px] pb-7 sm:px-7"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onCancel}
          className="absolute top-[37px] right-[22px] flex size-7 items-center justify-center rounded-md text-text-secondary hover:bg-[#f5f6f9]"
        >
          <XIcon size={18} />
        </button>

        <h2
          id="decline-title"
          className="pr-10 text-xl leading-7 font-semibold text-ink"
        >
          Decline {first}’s request?
        </h2>
        <p className="mt-px text-[13px] leading-4 text-text-tertiary">
          {request.day} · {request.time.split(" – ")[0]}
          {request.time.endsWith("PM") ? " PM" : " AM"} · {request.kind} ·{" "}
          {request.minutes} min · {rupees(request.price)}
        </p>

        <fieldset className="mt-[27px]">
          <legend className="text-[13px] leading-4 font-medium text-ink">
            Reason
          </legend>
          <div className="mt-[9px] flex flex-wrap gap-x-[9px] gap-y-2.5">
            {DECLINE_REASONS.map((item) => {
              const on = item === reason;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setReason(item)}
                  className={`h-[31px] rounded-full border px-3 text-[13px] leading-4 transition-colors ${
                    on
                      ? "border-ink bg-ink text-white"
                      : "border-border-default bg-white text-text-primary hover:bg-surface-subtle"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </fieldset>

        <label htmlFor="decline-message" className="mt-[21px] flex flex-col">
          <span className="text-[13px] leading-4 font-semibold text-ink">
            Message for {first}{" "}
            <span className="ml-0.5 font-normal text-[#8a8a94]">(optional)</span>
          </span>
          <span className="mt-[7px] text-[11px] leading-[14px] text-text-tertiary">
            {first} will see this. A short note on why helps.
          </span>
        </label>
        <div className="relative mt-[7px]">
          <textarea
            id="decline-message"
            ref={box}
            value={message}
            maxLength={LIMIT}
            onChange={(event) => setMessage(event.target.value)}
            placeholder={`e.g. “So sorry ${first}, I’m travelling that day — would love to chat another time!”`}
            className="block h-[90px] w-full resize-none rounded-[10px] border border-border-default px-4 pt-[11px] pb-6 text-[13px] leading-[21px] text-ink outline-none placeholder:text-[#a6a6ad] focus:border-[1.5px] focus:border-ink focus:px-[15.5px] focus:pt-[10.5px]"
          />
          <span className="pointer-events-none absolute right-4 bottom-[11px] text-[11px] leading-[14px] text-[#8a8a94]">
            {message.length} / {LIMIT}
          </span>
        </div>

        <label className="mt-[18px] flex cursor-pointer gap-2.5">
          <input
            type="checkbox"
            checked={sendLink}
            onChange={(event) => setSendLink(event.target.checked)}
            className="peer sr-only"
          />
          <span
            aria-hidden
            className={`mt-px flex size-[18px] shrink-0 items-center justify-center rounded-[5px] border peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink ${
              sendLink ? "border-ink bg-ink text-white" : "border-[#c9c8ce] bg-white"
            }`}
          >
            {sendLink ? <CheckIcon size={12} weight="bold" /> : null}
          </span>
          <span className="flex flex-col">
            <span className="text-sm leading-[18px] font-medium text-ink">
              Send my booking link so {first} can pick another time
            </span>
            <span className="mt-px text-xs leading-4 text-text-tertiary">
              They’ll see your open times for the next 30 days.
            </span>
          </span>
        </label>

        <p className="mt-[18px] flex min-h-[37px] items-center gap-2.5 rounded-[10px] bg-[#f5f6f9] px-3.5 py-2 text-xs leading-4 text-text-primary">
          <WalletIcon size={14} className="shrink-0 text-text-secondary" aria-hidden />
          {first} gets {request.pronoun} {rupees(request.price)} back automatically. The slot
          opens up for others.
        </p>

        <div className="mt-[18px] flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="h-[41px] w-[85px] rounded-lg border border-border-default bg-white text-sm font-semibold text-ink transition-colors hover:bg-surface-subtle"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-[41px] w-[141px] rounded-lg bg-[#e5484d] text-sm font-semibold text-white transition-colors hover:bg-[#d93d42]"
          >
            Decline request
          </button>
        </div>
      </div>
    </div>
  );
}
