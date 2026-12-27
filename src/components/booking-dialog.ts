import { getCalApi } from "@calcom/embed-react";

const embedUrl = "https://app.cal.com/embed/embed.js";

interface BookingCallbacks {
  signal: AbortSignal;
  calendarReady: boolean;
  onReady: () => void;
  onFailure: () => void;
}

export async function openBookingDialog(trigger: HTMLAnchorElement, callbacks: BookingCallbacks) {
  const { signal, calendarReady, onReady, onFailure } = callbacks;
  if (signal.aborted) return;

  function onScriptError(event: Event) {
    if (event.target instanceof HTMLScriptElement && event.target.src === embedUrl) onFailure();
  }

  document.addEventListener("error", onScriptError, { capture: true, signal });
  const cal = await getCalApi({ embedJsUrl: embedUrl });
  if (signal.aborted) return;

  if (!calendarReady) {
    cal("on", { action: "linkReady", callback: onReady });
    cal("on", { action: "linkFailed", callback: onFailure });
    signal.addEventListener("abort", () => {
      cal("off", { action: "linkReady", callback: onReady });
      cal("off", { action: "linkFailed", callback: onFailure });
    }, { once: true });
    cal("ui", { theme: "dark", styles: { branding: { brandColor: "#000000" } } });
  }

  // Cal.com restores focus to the element focused when the popup opens.
  trigger.focus({ preventScroll: true });
  const calLink = new URL(trigger.href).pathname.slice(1);
  cal("modal", { calLink, config: { layout: "month_view" } });
  if (calendarReady) onReady();
}
