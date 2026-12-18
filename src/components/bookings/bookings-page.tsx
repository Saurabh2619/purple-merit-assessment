"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CalendarIcon, CaretRightIcon, HandshakeIcon } from "@phosphor-icons/react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import {
  AgentCard,
  BookingLinkCard,
  NextCallCard,
  RequestCard,
  SectionHead,
  StatCards,
  SummaryCards,
  Toast,
  UpcomingRow,
  type CallPhase,
} from "@/components/bookings/parts";
import { RequestPanel } from "@/components/bookings/request-panel";
import { DeclineDialog } from "@/components/bookings/decline-dialog";
import { ConfirmDialog } from "@/components/bookings/confirm-dialog";
import {
  REQUESTS,
  UPCOMING,
  rupees,
  type CallRequest,
  type UpcomingCall,
} from "@/lib/bookings";

/**
 * Review views (?view=): simple, panel, decline, declined, join, live.
 * Each opens a designed state directly; the page also reaches them by use.
 * The design draws slightly different page content in each state, so a view
 * also picks which of those parts are shown.
 */
type Layout = {
  stats: boolean;
  tabs: boolean;
  conflict: boolean;
  messages: boolean;
  summary: boolean;
  cancelAll: boolean;
  /** A little less space under the page title. */
  tight: boolean;
};

const DEFAULT_LAYOUT: Layout = {
  stats: true,
  tabs: false,
  conflict: true,
  messages: false,
  summary: false,
  cancelAll: true,
  tight: false,
};

const VIEW_LAYOUTS: Record<string, Partial<Layout>> = {
  simple: { stats: false },
  panel: { stats: false, tabs: true, messages: true, cancelAll: false, tight: true },
  decline: { stats: false, tabs: true, messages: true, cancelAll: false },
  declined: { messages: true, summary: true, cancelAll: false, tight: true },
  join: { conflict: false, cancelAll: false },
  live: { conflict: false, cancelAll: false },
};

type Overlay =
  | { kind: "none" }
  | { kind: "panel"; id: string }
  | { kind: "decline"; id: string; from: "card" | "panel" }
  | { kind: "cancel"; id?: string };

type Notice = {
  text: string;
  undo?: () => void;
};

function initialState(view: string | null) {
  const declined = view === "declined";
  const requests = declined
    ? REQUESTS.filter((request) => request.id !== "priya")
    : REQUESTS;
  const overlay: Overlay =
    view === "panel"
      ? { kind: "panel", id: "priya" }
      : view === "decline"
        ? { kind: "decline", id: "priya", from: "card" }
        : { kind: "none" };
  const phase: CallPhase =
    view === "join" ? "join" : view === "live" ? "live" : "waiting";
  return { requests, overlay, phase, declined };
}

export function BookingsPage() {
  const view = useSearchParams().get("view");
  const start = initialState(view);
  const layout = { ...DEFAULT_LAYOUT, ...VIEW_LAYOUTS[view ?? ""] };
  const [tab, setTab] = useState<"Brands" | "Fans">("Fans");
  const [requests, setRequests] = useState<CallRequest[]>(start.requests);
  const [upcoming, setUpcoming] = useState<UpcomingCall[]>(UPCOMING);
  const [overlay, setOverlay] = useState<Overlay>(start.overlay);
  const [phase] = useState<CallPhase>(start.phase);
  const [notice, setNotice] = useState<Notice | null>(
    start.declined
      ? {
          text: "Request declined · Priya is refunded ₹1,500",
          undo: () => {
            setRequests(REQUESTS);
            setNotice(null);
          },
        }
      : null,
  );

  const find = (id: string) => requests.find((request) => request.id === id);

  function flash(next: Notice) {
    setNotice(next);
    window.setTimeout(
      () => setNotice((current) => (current === next ? null : current)),
      6000,
    );
  }

  function decline(id: string) {
    const before = requests;
    const request = find(id);
    if (!request) return;
    setRequests(before.filter((item) => item.id !== id));
    setOverlay({ kind: "none" });
    flash({
      text: `Request declined · ${request.firstName} is refunded ${rupees(request.price)}`,
      undo: () => {
        setRequests(before);
        setNotice(null);
      },
    });
  }

  function accept(id: string) {
    const request = find(id);
    if (!request) return;
    const beforeRequests = requests;
    const beforeUpcoming = upcoming;
    const [weekday, , date] = request.day.split(/[ ,]+/);
    setRequests(requests.filter((item) => item.id !== id));
    setUpcoming([
      ...upcoming,
      {
        id: request.id,
        name: request.name,
        dayLabel: weekday,
        date: Number(date),
        time: request.time,
        kind: request.kind,
        minutes: request.minutes,
        price: request.price,
      },
    ]);
    setOverlay({ kind: "none" });
    flash({
      text: `Call confirmed · ${request.firstName} has been notified`,
      undo: () => {
        setRequests(beforeRequests);
        setUpcoming(beforeUpcoming);
        setNotice(null);
      },
    });
  }

  function cancelCalls(id?: string) {
    const before = upcoming;
    setUpcoming(id ? upcoming.filter((call) => call.id !== id) : []);
    setOverlay({ kind: "none" });
    flash({
      text: id
        ? "Call cancelled · The fan is refunded in full"
        : `All ${before.length} upcoming calls cancelled · Fans are refunded in full`,
      undo: () => {
        setUpcoming(before);
        setNotice(null);
      },
    });
  }

  function copyLink(text: string) {
    navigator.clipboard?.writeText("https://creator.link/aisha").catch(() => {});
    flash({ text });
  }

  function join() {
    flash({ text: "Opening the call lobby…" });
  }

  const listed = layout.tabs && tab === "Brands" ? [] : requests;
  const panelRequest = overlay.kind === "panel" ? find(overlay.id) : undefined;
  const declineRequest =
    overlay.kind === "decline" ? find(overlay.id) : undefined;
  const cancelTarget =
    overlay.kind === "cancel" && overlay.id
      ? upcoming.find((call) => call.id === overlay.id)
      : undefined;

  return (
    <DashboardShell
      active="Bookings"
      overlay={
        <>
          {panelRequest ? (
            <RequestPanel
              request={panelRequest}
              onClose={() => setOverlay({ kind: "none" })}
              onDecline={() =>
                setOverlay({ kind: "decline", id: panelRequest.id, from: "panel" })
              }
              onAccept={() => accept(panelRequest.id)}
            />
          ) : null}
          {declineRequest ? (
            <DeclineDialog
              request={declineRequest}
              onCancel={() =>
                setOverlay(
                  overlay.kind === "decline" && overlay.from === "panel"
                    ? { kind: "panel", id: declineRequest.id }
                    : { kind: "none" },
                )
              }
              onConfirm={() => decline(declineRequest.id)}
            />
          ) : null}
          {overlay.kind === "cancel" ? (
            <ConfirmDialog
              title={
                cancelTarget
                  ? `Cancel your call with ${cancelTarget.name.split(" ")[0]}?`
                  : "Cancel all upcoming calls?"
              }
              body={
                cancelTarget
                  ? `${cancelTarget.name} gets ${rupees(cancelTarget.price)} back automatically and is told the call is off.`
                  : `All ${upcoming.length} fans get their money back automatically and are told the calls are off.`
              }
              confirmLabel={cancelTarget ? "Cancel call" : "Cancel all calls"}
              onCancel={() => setOverlay({ kind: "none" })}
              onConfirm={() => cancelCalls(cancelTarget?.id)}
            />
          ) : null}
          {notice ? <Toast onUndo={notice.undo}>{notice.text}</Toast> : null}
        </>
      }
    >
      <div
        className={`flex flex-col px-4 pt-6 pb-12 sm:px-6 lg:px-10 lg:pt-8 ${
          layout.tight ? "gap-6" : "gap-8"
        }`}
      >
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1.5">
            <h1 className="text-2xl leading-[31px] font-semibold text-ink">
              Bookings
            </h1>
            <p className="text-sm leading-[18px] text-text-secondary">
              Manage 1:1 call requests from fans and brands, and your upcoming
              calls.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/bookings/availability?mode=manage"
              className="flex h-[42px] w-fit shrink-0 items-center gap-2 rounded-[10px] border border-border-default bg-white px-[18px] text-sm font-semibold text-ink transition-colors hover:bg-surface-subtle"
            >
              <CalendarIcon size={16} aria-hidden />
              Manage availability &amp; Pricing
            </Link>
            {layout.tabs ? (
              <button
                type="button"
                onClick={() =>
                  copyLink("Booking link copied · Send it to the brand")
                }
                className="flex h-[42px] items-center gap-2 rounded-[10px] bg-ink px-[18px] text-sm font-semibold text-white transition-colors hover:bg-ink-hover"
              >
                <HandshakeIcon size={16} aria-hidden />
                Schedule a brand call
              </button>
            ) : null}
          </div>
        </header>

        {layout.stats ? <StatCards /> : null}

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          <div className="flex min-w-0 flex-1 flex-col lg:max-w-[736px]">
            <div
              className={`flex items-center ${
                layout.tabs ? "h-[43px] justify-between" : "h-[18px] justify-end"
              }`}
            >
              {layout.tabs ? (
                <div className="flex h-[43px] gap-1 rounded-xl border border-border-default bg-white p-1">
                  {(["Brands", "Fans"] as const).map((item) => (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={tab === item}
                      onClick={() => setTab(item)}
                      className={`rounded-lg px-[18px] text-sm leading-[18px] ${
                        tab === item
                          ? "bg-ink font-semibold text-white"
                          : "font-medium text-text-secondary hover:text-ink"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              ) : null}
              <Link
                href="/bookings/past"
                className="flex items-center gap-1 text-sm leading-[18px] font-medium text-text-primary hover:text-ink"
              >
                Past calls <CaretRightIcon size={12} aria-hidden />
              </Link>
            </div>

            <section
              className={`flex flex-col ${!layout.stats || layout.summary ? "mt-5" : "mt-6"}`}
            >
              <SectionHead
                title="Needs your response"
                count={listed.length}
                aside="Unanswered requests expire after 48h, or 2h before the call"
              />
              <div className="mt-3 flex flex-col gap-[13px]">
                {listed.length ? (
                  listed.map((request) => (
                    <RequestCard
                      key={request.id}
                      request={request}
                      showConflict={layout.conflict}
                      showMessage={layout.messages}
                      acceptCheck={layout.messages}
                      highlighted={
                        overlay.kind === "panel" &&
                        overlay.id === request.id
                      }
                      onDetails={() =>
                        setOverlay({ kind: "panel", id: request.id })
                      }
                      onDecline={() =>
                        setOverlay({
                          kind: "decline",
                          id: request.id,
                          from: "card",
                        })
                      }
                      onAccept={() => accept(request.id)}
                    />
                  ))
                ) : (
                  <p className="rounded-xl border border-dashed border-border-default px-5 py-6 text-center text-[13px] text-text-tertiary">
                    You’re all caught up. New requests show up here.
                  </p>
                )}
              </div>
            </section>

            <section
              className={`flex flex-col ${
                !layout.stats || layout.summary ? "mt-5" : "mt-6"
              }`}
            >
              <SectionHead title="Upcoming" count={upcoming.length} />
              <ul className="mt-3 flex flex-col overflow-hidden rounded-xl border border-border-default bg-white">
                {upcoming.length ? (
                  upcoming.map((call) => (
                    <UpcomingRow
                      key={call.id}
                      call={call}
                      phase={phase}
                      onJoin={join}
                      onDetails={() =>
                        flash({
                          text: `${call.name} · ${call.dayLabel} ${call.date} · ${call.time} · ${rupees(call.price)} paid`,
                        })
                      }
                      onReschedule={() =>
                        flash({
                          text: `${call.name.split(" ")[0]} was asked to pick a new time`,
                        })
                      }
                      onCancel={() => setOverlay({ kind: "cancel", id: call.id })}
                    />
                  ))
                ) : (
                  <li className="px-5 py-6 text-center text-[13px] text-text-tertiary">
                    No upcoming calls.
                  </li>
                )}
              </ul>
              {layout.cancelAll && upcoming.length ? (
                <button
                  type="button"
                  onClick={() => setOverlay({ kind: "cancel" })}
                  className="mx-auto mt-[45px] h-[47px] rounded-[10px] bg-[#e5484d] px-[21px] text-[13px] font-medium text-white transition-colors hover:bg-[#d93d42]"
                >
                  Cancel all upcoming calls
                </button>
              ) : null}
            </section>
          </div>

          <aside className="flex flex-col gap-4 lg:w-[340px] lg:shrink-0">
            {layout.summary ? <SummaryCards /> : null}
            <NextCallCard
              phase={phase}
              call={upcoming.find((call) => call.today)}
              onJoin={join}
            />
            <AgentCard />
            {layout.tabs ? (
              <BookingLinkCard
                onCopy={() => copyLink("Booking link copied")}
              />
            ) : null}
          </aside>
        </div>
      </div>
    </DashboardShell>
  );
}
