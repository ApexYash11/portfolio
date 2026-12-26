"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";

export default function DeferredContributionGraph({ profileUrl }: { profileUrl: string }) {
  const marker = useRef<HTMLSpanElement>(null);
  const [Graph, setGraph] = useState<ComponentType>();
  const [status, setStatus] = useState<"idle" | "loading" | "unavailable">("idle");

  useEffect(() => {
    const disclosure = marker.current?.closest("details");
    if (!disclosure) return;
    let active = true;
    let loading = false;

    function loadOnOpen() {
      if (!disclosure?.open || loading) return;
      loading = true;
      setStatus("loading");
      import("./contribution-graph")
        .then(({ default: Calendar }) => {
          if (active) setGraph(() => Calendar);
        })
        .catch(() => {
          loading = false;
          if (active) setStatus("unavailable");
        });
    }

    disclosure.addEventListener("toggle", loadOnOpen);
    // A native disclosure can already be open when its client code hydrates.
    const frame = requestAnimationFrame(loadOnOpen);
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      disclosure.removeEventListener("toggle", loadOnOpen);
    };
  }, []);

  const fallback = <a href={profileUrl} className="hero-link text-primary">View the contribution calendar on GitHub</a>;

  return (
    <>
      <span ref={marker} hidden />
      {Graph ? <Graph /> : status === "loading" ? (
        <p role="status" className="text-sm text-muted-foreground">Loading contribution calendar…</p>
      ) : status === "unavailable" ? fallback : null}
      <noscript>{fallback}</noscript>
    </>
  );
}
