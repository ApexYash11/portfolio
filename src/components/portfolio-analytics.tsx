"use client";

import { Analytics } from "@vercel/analytics/next";
import { track, type BeforeSend } from "@vercel/analytics/react";
import { useEffect } from "react";

type PortfolioEvent = "resume_download" | "github_outbound" | "booking_start" | "booking_confirmed";
type Demo = "gatewise" | "stockiq" | "claimwise";

const interactedDemos = new Set<Demo>();

export function trackPortfolioEvent(event: PortfolioEvent) {
  track(event);
}

export function trackDemoInteraction(demo: Demo) {
  if (interactedDemos.has(demo)) return;
  interactedDemos.add(demo);
  track("demo_interaction", { demo });
}

const stripUrlParameters: BeforeSend = (event) => {
  const url = new URL(event.url);
  return { ...event, url: `${url.origin}${url.pathname}` };
};

function trackLink(event: MouseEvent) {
  if (!event.isTrusted || event.defaultPrevented || !(event.target instanceof Element)) return;
  const link = event.target.closest("a[href]");
  if (!(link instanceof HTMLAnchorElement)) return;

  if (link.origin === window.location.origin && link.pathname === "/resume.pdf" && link.hasAttribute("download")) {
    trackPortfolioEvent("resume_download");
  } else if (link.protocol === "https:" && link.hostname === "github.com") {
    trackPortfolioEvent("github_outbound");
  }
}

export function PortfolioAnalytics() {
  useEffect(() => {
    function trackMiddleClick(event: MouseEvent) {
      if (event.button === 1) trackLink(event);
    }

    document.addEventListener("click", trackLink);
    document.addEventListener("auxclick", trackMiddleClick);
    return () => {
      document.removeEventListener("click", trackLink);
      document.removeEventListener("auxclick", trackMiddleClick);
    };
  }, []);

  return <Analytics beforeSend={stripUrlParameters} />;
}
