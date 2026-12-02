"use client";

import { useEffect, useRef } from "react";

export default function PortfolioMotion() {
  const marker = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = marker.current?.closest("main");
    if (!page || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("has-entered");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -4% 0px" });

    // A server-rendered entry may already be on screen when hydration finishes.
    const viewportHeight = document.documentElement.clientHeight;
    page.querySelectorAll("[data-reveal]").forEach(element => {
      const bounds = element.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= viewportHeight) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return <div ref={marker} className="reading-progress" aria-hidden="true" />;
}
