"use client";

import { useEffect, useRef } from "react";

export function ConfirmDialog({
  title,
  body,
  confirmLabel,
  onCancel,
  onConfirm,
}: {
  title: string;
  body: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const keep = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    keep.current?.focus();
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/[0.42] px-4"
      onKeyDown={(event) => event.key === "Escape" && onCancel()}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        aria-describedby="confirm-body"
        style={{ marginTop: "max(24px, calc(50dvh - 110px))" }}
        className="mx-auto mb-6 flex w-full max-w-[440px] flex-col rounded-[20px] bg-white px-5 pt-[27px] pb-7 sm:px-7"
      >
        <h2 id="confirm-title" className="text-xl leading-7 font-semibold text-ink">
          {title}
        </h2>
        <p
          id="confirm-body"
          className="mt-2 text-sm leading-[21px] text-text-secondary"
        >
          {body}
        </p>
        <div className="mt-6 flex justify-end gap-2.5">
          <button
            ref={keep}
            type="button"
            onClick={onCancel}
            className="h-[41px] rounded-lg border border-border-default bg-white px-4 text-sm font-semibold text-ink transition-colors hover:bg-surface-subtle"
          >
            Keep calls
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-[41px] rounded-lg bg-[#e5484d] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#d93d42]"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
