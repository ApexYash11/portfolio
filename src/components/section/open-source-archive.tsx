"use client";

import { useState, type ReactNode } from "react";

export function OpenSourceArchive({ children }: { children: ReactNode }) {
  const [showAll, setShowAll] = useState(false);

  return (
    <>
      <div>
        <button
          type="button"
          onClick={() => setShowAll(value => !value)}
          aria-expanded={showAll}
          aria-controls="open-source-full-list"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border/60 bg-card/40 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
        >
          {showAll ? "Show less" : "Show all contributions"}
        </button>
      </div>

      <div id="open-source-full-list" className="flex flex-col gap-4" hidden={!showAll}>
        {children}
      </div>
    </>
  );
}
