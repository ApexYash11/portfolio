"use client";

import { useState, type ComponentType } from "react";

const archiveHref = "/open-source";

export function OpenSourceArchive() {
  const [showAll, setShowAll] = useState(false);
  const [list, setList] = useState<ComponentType | "loading" | "unavailable" | null>(null);
  const List = typeof list === "function" ? list : null;

  function toggleArchive() {
    setShowAll(!showAll);
    if (showAll || list === "loading" || typeof list === "function") return;

    setList("loading");
    import("./open-source-list")
      .then(({ OpenSourceList }) => setList(() => OpenSourceList))
      .catch(() => setList("unavailable"));
  }

  return (
    <>
      <div>
        <button
          type="button"
          onClick={toggleArchive}
          aria-expanded={showAll}
          aria-controls="open-source-full-list"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border/60 bg-card/40 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
        >
          {showAll ? "Show less" : "Show all contributions"}
        </button>
      </div>

      <div id="open-source-full-list" className="flex flex-col gap-4" hidden={!showAll}>
        {list === "loading" && <p role="status">Loading contributions…</p>}
        {list === "unavailable" && (
          <div>
            <p role="status">The list could not load here.</p>
            <a className="hero-link text-primary" href={archiveHref}>Open the contribution archive</a>
          </div>
        )}
        {List && <List />}
      </div>
      <noscript><a className="hero-link text-primary" href={archiveHref}>Open the contribution archive</a></noscript>
    </>
  );
}
