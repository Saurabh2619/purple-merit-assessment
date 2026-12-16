"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { ImageIcon, WarningIcon } from "@phosphor-icons/react";
import { PrimaryButton } from "@/components/ui/button";

/** The crop maths uses the design's 376px preview; CSS scales it with %. */
const STAGE = 376;
const RING = 280;
const OUTPUT = 400;
const MAX_ZOOM = 1.9;
const START = 0.25;

const percent = (value: number) => `${(value / STAGE) * 100}%`;
const clamp = (value: number, limit: number) =>
  Math.max(-limit, Math.min(limit, value));

function DialogCard({
  title,
  hint,
  children,
  onCancel,
  actionLabel,
  onAction,
}: {
  title: string;
  hint: string;
  children: ReactNode;
  onCancel: () => void;
  actionLabel: string;
  onAction: () => void;
}) {
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    card.current?.focus();
  }, []);

  return (
    <div
      ref={card}
      role="dialog"
      aria-modal="true"
      aria-labelledby="photo-dialog-title"
      tabIndex={-1}
      onKeyDown={(event) => event.key === "Escape" && onCancel()}
      style={{ marginTop: "max(24px, calc(50dvh - 320px))" }}
      className="mx-auto mb-6 flex w-full max-w-[440px] flex-col items-center gap-5 rounded-[20px] bg-white p-5 font-body shadow-dialog outline-none sm:p-8"
    >
      <h2
        id="photo-dialog-title"
        className="text-[22px] leading-[27px] font-bold text-text-primary"
      >
        {title}
      </h2>
      <p className="text-center text-[13px] leading-4 text-text-secondary">
        {hint}
      </p>
      {children}
      <div className="flex w-full items-center gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="flex-[158] py-3.5 text-sm leading-[17px] font-medium text-text-secondary hover:text-text-primary"
        >
          Cancel
        </button>
        <div className="flex-[206]">
          <PrimaryButton type="button" label="medium" onClick={onAction}>
            {actionLabel}
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}

export function CropDialog({
  image,
  onCancel,
  onSave,
}: {
  image: HTMLImageElement;
  onCancel: () => void;
  onSave: (photo: string) => void;
}) {
  const [level, setLevel] = useState(START);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number } | null>(null);

  const cover =
    STAGE / Math.min(image.naturalWidth || 1, image.naturalHeight || 1);
  const scale = cover * (1 + level * (MAX_ZOOM - 1));
  const width = image.naturalWidth * scale;
  const height = image.naturalHeight * scale;
  // The ring must always stay on the photo.
  const x = clamp(offset.x, (width - RING) / 2);
  const y = clamp(offset.y, (height - RING) / 2);

  const move = (dx: number, dy: number) => setOffset({ x: x + dx, y: y + dy });

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    const ratio = STAGE / event.currentTarget.clientWidth;
    move(
      (event.clientX - drag.current.x) * ratio,
      (event.clientY - drag.current.y) * ratio,
    );
    drag.current = { x: event.clientX, y: event.clientY };
  }

  function handleKeyDown(event: KeyboardEvent) {
    const steps: Record<string, [number, number]> = {
      ArrowLeft: [-8, 0],
      ArrowRight: [8, 0],
      ArrowUp: [0, -8],
      ArrowDown: [0, 8],
    };
    const step = steps[event.key];
    if (!step) return;
    event.preventDefault();
    move(...step);
  }

  function save() {
    const canvas = document.createElement("canvas");
    canvas.width = OUTPUT;
    canvas.height = OUTPUT;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, OUTPUT, OUTPUT);
    const size = RING / scale;
    context.drawImage(
      image,
      image.naturalWidth / 2 - x / scale - size / 2,
      image.naturalHeight / 2 - y / scale - size / 2,
      size,
      size,
      0,
      0,
      OUTPUT,
      OUTPUT,
    );
    onSave(canvas.toDataURL("image/jpeg", 0.9));
  }

  return (
    <DialogCard
      title="Crop your photo"
      hint="For best results, use a PNG or JPG image at least 300 × 300px."
      onCancel={onCancel}
      actionLabel="Save Photo"
      onAction={save}
    >
      <div
        role="group"
        tabIndex={0}
        aria-label="Photo position. Drag, or use the arrow keys."
        onKeyDown={handleKeyDown}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerMove={handlePointerMove}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
        className="relative aspect-square w-full cursor-grab touch-none overflow-hidden rounded-xl bg-surface-muted select-none active:cursor-grabbing"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- local file preview */}
        <img
          src={image.src}
          alt=""
          draggable={false}
          className="absolute max-w-none"
          style={{
            width: percent(width),
            height: percent(height),
            left: percent(STAGE / 2 + x - width / 2),
            top: percent(STAGE / 2 + y - height / 2),
          }}
        />
        <div className="pointer-events-none absolute inset-[12.766%] rounded-full border-2 border-white shadow-[0_0_0_2000px_rgb(0_0_0/0.3)]" />
      </div>
      <div className="flex h-5 w-full items-center gap-3.5 text-text-primary">
        <ImageIcon size={16} className="shrink-0" aria-hidden />
        <input
          type="range"
          aria-label="Zoom"
          min={0}
          max={1}
          step={0.01}
          value={level}
          onChange={(event) => setLevel(Number(event.target.value))}
          className="zoom-slider min-w-0 flex-1"
        />
        <ImageIcon size={20} className="shrink-0" aria-hidden />
      </div>
    </DialogCard>
  );
}

export function UploadFailedDialog({
  onCancel,
  onRetry,
}: {
  onCancel: () => void;
  onRetry: () => void;
}) {
  return (
    <DialogCard
      title="Upload failed"
      hint="Check your connection and try again."
      onCancel={onCancel}
      actionLabel="Try Again"
      onAction={onRetry}
    >
      <div className="relative aspect-square w-full rounded-xl bg-surface-muted text-center">
        <div className="absolute top-[37.23%] left-1/2 flex size-14 -translate-x-1/2 items-center justify-center rounded-full bg-white text-text-primary">
          <WarningIcon size={28} aria-hidden />
        </div>
        <p className="absolute inset-x-0 top-[55.85%] text-sm leading-[17px] font-medium text-text-primary">
          Upload failed
        </p>
      </div>
    </DialogCard>
  );
}
