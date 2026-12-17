"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  CalendarIcon,
  VideoCameraIcon,
  PhoneIcon,
  WalletIcon,
  XIcon,
} from "@phosphor-icons/react";
import { RespondChip } from "@/components/bookings/parts";
import { rupees, type CallRequest } from "@/lib/bookings";

function Row({
  icon,
  label,
  value,
  note,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  note?: string;
}) {
  return (
    <div className="flex gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#f5f6f9] text-text-secondary">
        {icon}
      </span>
      <div className="flex flex-col pt-0.5">
        <p className="text-xs leading-4 text-text-tertiary">{label}</p>
        <p className="mt-[3px] text-[15px] leading-5 font-semibold text-ink">
          {value}
        </p>
        {note ? (
          <p className="mt-[3px] text-xs leading-[17px] text-[#8a8a94]">{note}</p>
        ) : null}
      </div>
    </div>
  );
}

export function RequestPanel({
  request,
  onClose,
  onDecline,
  onAccept,
}: {
  request: CallRequest;
  onClose: () => void;
  onDecline: () => void;
  onAccept: () => void;
}) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    panel.current?.focus();
  }, []);

  return (
    <div className="fixed inset-0 z-40">
      <button
        type="button"
        aria-label="Close details"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 bg-black/20"
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="request-panel-title"
        tabIndex={-1}
        onKeyDown={(event) => event.key === "Escape" && onClose()}
        className="absolute inset-y-0 right-0 flex w-full max-w-[500px] flex-col rounded-l-2xl bg-white outline-none"
      >
        <div className="flex flex-1 flex-col overflow-y-auto px-7 pt-7">
          <div className="flex items-start gap-4 border-b border-border-default pb-5">
            <span className="flex size-[50px] shrink-0 items-center justify-center rounded-full bg-[#f5f6f9] text-xl font-medium text-ink">
              {request.name[0]}
            </span>
            <div className="flex min-w-0 flex-1 flex-col pt-[3px]">
              <h2
                id="request-panel-title"
                className="text-lg leading-6 font-semibold text-ink"
              >
                {request.name}
              </h2>
              <p className="mt-0.5 text-[13px] leading-4 text-text-tertiary">
                {request.handle} · {request.fanSince}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <span className="flex h-5 items-center rounded-full bg-[#f5f6f9] px-2.5 text-[11px] leading-[14px] font-medium text-text-primary">
                  {request.tag}
                </span>
                <RespondChip value={request.respondIn} />
              </div>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="-mt-0.5 -mr-1 flex size-7 items-center justify-center rounded-md text-text-secondary hover:bg-[#f5f6f9]"
            >
              <XIcon size={18} />
            </button>
          </div>

          <div className="flex flex-col gap-[14px] pt-[21px]">
            <Row
              icon={
                request.kind === "Video" ? (
                  <VideoCameraIcon size={14} />
                ) : (
                  <PhoneIcon size={14} />
                )
              }
              label="Call"
              value={`${request.kind} call · ${request.minutes} min`}
            />
            <Row
              icon={<CalendarIcon size={14} />}
              label="When"
              value={`${request.day} · ${request.time} IST`}
              note={
                request.conflict
                  ? "1 other request for this time — the first one you accept gets the slot"
                  : undefined
              }
            />
            <Row
              icon={<WalletIcon size={14} />}
              label="Payment"
              value={`${rupees(request.price)} paid`}
              note={`Held safely until you accept. Refunded to ${request.firstName} automatically if you decline.`}
            />
          </div>

          <div className="mt-[22px] mb-6 rounded-xl bg-[#f5f6f9] px-4 pt-[15px] pb-4">
            <p className="text-xs leading-4 font-semibold text-text-secondary">
              Message from {request.firstName}
            </p>
            <p className="mt-1.5 text-sm leading-[21px] text-text-primary">
              “{request.fullMessage}”
            </p>
          </div>
        </div>

        <div className="mx-7 flex justify-end gap-2.5 border-t border-border-default pt-4 pb-7">
          <button
            type="button"
            onClick={onDecline}
            className="h-[41px] w-[88px] rounded-lg border border-[#f3a7a5] bg-white text-sm font-semibold text-[#e5484d] transition-colors hover:bg-[#fdeceb]"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={onAccept}
            className="h-[41px] w-[83px] rounded-lg bg-ink text-sm font-semibold text-white transition-colors hover:bg-ink-hover"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
