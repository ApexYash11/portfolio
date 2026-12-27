"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { trackPortfolioEvent } from "@/components/portfolio-analytics";

const bookingUrl = "https://cal.com/yash-maheshwari-qklkhu/30min";

function trackConfirmedBooking() {
  trackPortfolioEvent("booking_confirmed");
}

export function BookingLink({ className, children }: { className: string; children: ReactNode }) {
  const cancelOpening = useRef<(() => void) | null>(null);
  const calendarReady = useRef(false);
  useEffect(() => () => cancelOpening.current?.(), []);

  function openBooking(trigger: HTMLAnchorElement, isTrusted: boolean) {
    if (cancelOpening.current) return;
    if (isTrusted) trackPortfolioEvent("booking_start");
    const controller = new AbortController();

    function cleanup() {
      if (controller.signal.aborted) return;
      cancelOpening.current = null;
      clearTimeout(timeout);
      controller.abort();
    }

    function onReady() {
      if (controller.signal.aborted) return;
      calendarReady.current = true;
      cleanup();
    }

    function openDirectLink() {
      if (controller.signal.aborted) return;
      cleanup();
      window.location.assign(bookingUrl);
    }

    const timeout = window.setTimeout(openDirectLink, 8000);
    cancelOpening.current = cleanup;

    import("./booking-dialog")
      .then(({ openBookingDialog }) => openBookingDialog(trigger, {
        signal: controller.signal,
        calendarReady: calendarReady.current,
        onReady,
        onFailure: openDirectLink,
        onDismiss: cleanup,
        onConfirmed: trackConfirmedBooking,
      }))
      .catch(openDirectLink);
  }

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      if (event.nativeEvent.isTrusted) trackPortfolioEvent("booking_start");
      return;
    }
    event.preventDefault();
    openBooking(event.currentTarget, event.nativeEvent.isTrusted);
  }

  return (
    <a
      href={bookingUrl}
      className={className}
      aria-label="Prefer a call? Schedule a 30-minute call with Yash"
      onClick={handleClick}
      onAuxClick={event => {
        if (event.button === 1 && event.nativeEvent.isTrusted) trackPortfolioEvent("booking_start");
      }}
      onKeyDown={event => {
        if (event.key !== " ") return;
        event.preventDefault();
        if (!event.repeat) openBooking(event.currentTarget, event.nativeEvent.isTrusted);
      }}
    >
      {children}
    </a>
  );
}
