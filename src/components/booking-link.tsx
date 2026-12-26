"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, type MouseEvent } from "react";
import { Button } from "@/components/ui/button";

const eventPath = "yash-maheshwari-qklkhu/30min";
const bookingUrl = `https://cal.com/${eventPath}`;
const embedUrl = "https://app.cal.com/embed/embed.js";
type CalApi = Awaited<ReturnType<typeof import("@calcom/embed-react").getCalApi>>;

export function BookingLink() {
  const cancelOpening = useRef<(() => void) | null>(null);
  const calendarReady = useRef(false);
  useEffect(() => () => cancelOpening.current?.(), []);

  function openBooking(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    if (cancelOpening.current) return;
    const trigger = event.currentTarget;
    let cal: CalApi | undefined;
    let active = true;

    function cleanup() {
      active = false;
      cancelOpening.current = null;
      clearTimeout(timeout);
      document.removeEventListener("error", onScriptError, true);
      cal?.("off", { action: "linkReady", callback: onReady });
      cal?.("off", { action: "linkFailed", callback: openDirectLink });
    }

    function onReady() {
      calendarReady.current = true;
      cleanup();
    }

    function openDirectLink() {
      if (!active) return;
      cleanup();
      window.location.assign(bookingUrl);
    }

    function onScriptError(event: Event) {
      if (event.target instanceof HTMLScriptElement && event.target.src === embedUrl) openDirectLink();
    }

    const timeout = window.setTimeout(openDirectLink, 8000);
    document.addEventListener("error", onScriptError, true);
    cancelOpening.current = cleanup;

    import("@calcom/embed-react")
      .then(({ getCalApi }) => getCalApi({ embedJsUrl: embedUrl }))
      .then(api => {
        if (!active) return;
        cal = api;
        if (!calendarReady.current) {
          cal("on", { action: "linkReady", callback: onReady });
          cal("on", { action: "linkFailed", callback: openDirectLink });
          cal("ui", { theme: "dark", styles: { branding: { brandColor: "#000000" } } });
        }
        // Cal.com restores focus to the element focused when the popup opens.
        trigger.focus({ preventScroll: true });
        cal("modal", { calLink: eventPath, config: { layout: "month_view" } });
        if (calendarReady.current) cleanup();
      })
      .catch(openDirectLink);
  }

  return (
    <Button asChild variant="outline" className="mt-4 h-10 rounded-sm px-4">
      <a
        href={bookingUrl}
        aria-label="Prefer a call? Schedule a 30-minute call with Yash"
        onClick={openBooking}
        onKeyDown={event => {
          if (event.key !== " ") return;
          event.preventDefault();
          if (!event.repeat) event.currentTarget.click();
        }}
      >
        Prefer a call? <ArrowUpRight aria-hidden />
      </a>
    </Button>
  );
}
