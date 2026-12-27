"use client";

import { useEffect, useRef } from "react";

export default function PortfolioMotion() {
  const marker = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = marker.current?.closest("main");
    if (!page || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = page.querySelectorAll("[data-reveal], .reader-body > h2, .reader-body > p:has(> a:only-child > img:only-child)");
    const awaitingInitialBounds = new Set(targets);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        // Content already on screen on startup should stay visible without an entrance animation.
        const { top, bottom } = entry.boundingClientRect;
        if (awaitingInitialBounds.delete(entry.target) && bottom > 0 && top < window.innerHeight) {
          observer.unobserve(entry.target);
          continue;
        }
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("has-entered");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -4% 0px" });

    targets.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return <div ref={marker} className="reading-progress" aria-hidden="true" />;
}
