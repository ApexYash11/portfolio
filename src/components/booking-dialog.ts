import { getCalApi } from "@calcom/embed-react";

const embedUrl = "https://app.cal.com/embed/embed.js";
let calApi: ReturnType<typeof getCalApi> | undefined;
let subscribedToConfirmations = false;
const confirmedBookings = new Set<string>();

function loadCalApi() {
  if (calApi) return calApi;

  const listeners = new AbortController();
  const scriptLoaded = new Promise<void>((resolve, reject) => {
    function onScriptEvent(event: Event) {
      if (!(event.target instanceof HTMLScriptElement) || event.target.src !== embedUrl) return;
      if (event.type === "load") resolve();
      else reject(new Error("Cal embed script failed to load"));
    }

    const options = { capture: true, signal: listeners.signal };
    document.addEventListener("load", onScriptEvent, options);
    document.addEventListener("error", onScriptEvent, options);
  });

  // getCalApi initializes the queue before the script can execute its commands.
  calApi = Promise.all([getCalApi({ embedJsUrl: embedUrl }), scriptLoaded])
    .then(([cal]) => cal)
    .finally(() => listeners.abort());
  return calApi;
}

interface BookingCallbacks {
  signal: AbortSignal;
  calendarReady: boolean;
  onReady: () => void;
  onFailure: () => void;
  onDismiss: () => void;
  onConfirmed?: () => void;
}

export async function openBookingDialog(trigger: HTMLAnchorElement, callbacks: BookingCallbacks) {
  const { signal, calendarReady, onReady, onFailure, onDismiss, onConfirmed } = callbacks;
  if (signal.aborted) return;

  const cal = await loadCalApi();
  if (signal.aborted || !trigger.isConnected) return;

  if (!calendarReady) {
    // Cal dispatches a non-bubbling close event on its host element.
    document.addEventListener("close", event => {
      const modal = event.target;
      if (!(modal instanceof HTMLElement) || modal.localName !== "cal-modal-box") return;

      // Detach the iframe's browsing context before a retry can receive its messages.
      const iframe = modal.querySelector("iframe");
      iframe?.remove();
      modal.remove();
      if (iframe) {
        // Cal has no disposal command. Release the detached frame from the
        // current SDK's message registry when it exposes that registry.
        const embed = cal as typeof cal & {
          instance?: { constructor: { iframesByNamespace?: Record<string, Set<HTMLIFrameElement>> } };
        };
        const frames = embed.instance?.constructor.iframesByNamespace?.[""];
        if (frames instanceof Set) frames.delete(iframe);
      }
      onDismiss();
    }, { capture: true, signal });
    cal("on", { action: "linkReady", callback: onReady });
    cal("on", { action: "linkFailed", callback: onFailure });
    signal.addEventListener("abort", () => {
      cal("off", { action: "linkReady", callback: onReady });
      cal("off", { action: "linkFailed", callback: onFailure });
    }, { once: true });
    cal("ui", { theme: "dark", styles: { branding: { brandColor: "#000000" } } });
  }

  if (onConfirmed && !subscribedToConfirmations) {
    // The opening signal ends at linkReady. Confirmations arrive later in the same embed.
    cal("on", {
      action: "bookingSuccessfulV2",
      callback: (event: CustomEvent<{ data?: { uid?: unknown; status?: unknown } }>) => {
        const { uid, status } = event.detail?.data ?? {};
        if (typeof status !== "string" || status.toLowerCase() !== "accepted") return;
        if (typeof uid !== "string" || !uid || confirmedBookings.has(uid)) return;
        confirmedBookings.add(uid);
        onConfirmed();
      },
    });
    subscribedToConfirmations = true;
  }

  // Cal.com restores focus to the element focused when the popup opens.
  trigger.focus({ preventScroll: true });
  const calLink = new URL(trigger.href).pathname.slice(1);
  cal("modal", { calLink, config: { layout: "month_view" } });
  if (calendarReady) onReady();
}
