"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";

const bookingUrl = "https://cal.com/yash-maheshwari-qklkhu/30min";

export function BookingLink({ className, children }: { className: string; children: ReactNode }) {
  const cancelOpening = useRef<(() => void) | null>(null);
  const calendarReady = useRef(false);
  useEffect(() => () => cancelOpening.current?.(), []);

  function openBooking(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    if (cancelOpening.current) return;
    const trigger = event.currentTarget;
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
      }))
      .catch(openDirectLink);
  }

  return (
    <a
      href={bookingUrl}
      className={className}
      aria-label="Prefer a call? Schedule a 30-minute call with Yash"
      onClick={openBooking}
      onKeyDown={event => {
        if (event.key !== " ") return;
        event.preventDefault();
        if (!event.repeat) event.currentTarget.click();
      }}
    >
      {children}
    </a>
  );
}
