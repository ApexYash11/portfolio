"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { trackDemoInteraction } from "@/components/portfolio-analytics";
import { shouldFocusDemoOnRestore } from "@/lib/demo-navigation.mjs";
import { DemoLinks } from "./demo-links";
import type { GatewiseExample } from "../project-demos-section";

type DemoId = "gatewise" | "stockiq" | "claimwise";

const demoChoices: { id: DemoId; label: string }[] = [
  { id: "gatewise", label: "Gatewise" },
  { id: "stockiq", label: "StockIQ" },
  { id: "claimwise", label: "ClaimWise" },
];

const loadDemo = {
  stockiq: () => import("./stockiq-demo"),
  claimwise: () => import("./claimwise-demo"),
};

export function ProjectDemoSwitcher({ gatewise }: { gatewise: GatewiseExample }) {
  const [selection, setSelection] = useState<{ id: DemoId; Panel?: ComponentType } | null>(null);
  const [status, setStatus] = useState<{ id: DemoId; loading: boolean } | null>(null);
  const shell = useRef<HTMLDivElement>(null);
  const latestRequest = useRef(0);
  const displayedDemo = useRef<DemoId>("gatewise");
  const activeDemo = selection?.id ?? "gatewise";
  const Panel = selection?.Panel;

  const selectDemo = useCallback(async (id: DemoId) => {
    const request = ++latestRequest.current;
    if (id === displayedDemo.current || id === "gatewise") {
      if (id !== displayedDemo.current) setSelection({ id });
      displayedDemo.current = id;
      setStatus(null);
      return;
    }

    setStatus({ id, loading: true });
    try {
      const { default: SelectedPanel } = await loadDemo[id]();
      if (latestRequest.current !== request) return;
      displayedDemo.current = id;
      setSelection({ id, Panel: SelectedPanel });
      setStatus(null);
    } catch {
      if (latestRequest.current === request) setStatus({ id, loading: false });
    }
  }, []);

  useEffect(() => {
    let scrollFrame = 0;

    function restoreDemo() {
      const id = new URLSearchParams(window.location.search).get("demo");
      const choice = demoChoices.find(demo => demo.id === id);
      void selectDemo(choice?.id ?? "gatewise");
      cancelAnimationFrame(scrollFrame);
      if (!choice || !shouldFocusDemoOnRestore(window.location.hash)) return;

      scrollFrame = requestAnimationFrame(() => {
        shell.current?.closest("section")?.scrollIntoView({ block: "start", behavior: "instant" });
        shell.current?.querySelector<HTMLButtonElement>(`[data-demo="${choice.id}"]`)?.focus({ preventScroll: true });
      });
    }

    function followProjectShortcut(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[data-demo-link]");
      const id = demoChoices.find(demo => demo.id === link?.dataset.demoLink)?.id;
      if (!link || !id || link.target === "_blank") return;

      void selectDemo(id);
      cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(() => {
        shell.current?.closest("section")?.scrollIntoView({ block: "start", behavior: "instant" });
        shell.current?.querySelector<HTMLButtonElement>(`[data-demo="${id}"]`)?.focus({ preventScroll: true });
      });
    }

    if (new URLSearchParams(window.location.search).has("demo")) restoreDemo();
    window.addEventListener("popstate", restoreDemo);
    document.addEventListener("click", followProjectShortcut, true);
    return () => {
      window.removeEventListener("popstate", restoreDemo);
      document.removeEventListener("click", followProjectShortcut, true);
      cancelAnimationFrame(scrollFrame);
    };
  }, [selectDemo]);

  function chooseDemo(id: DemoId) {
    const url = new URL(window.location.href);
    if (url.searchParams.get("demo") !== id || url.hash !== "#demos") {
      url.searchParams.set("demo", id);
      url.hash = "demos";
      window.history.pushState(null, "", url);
    }
    void selectDemo(id);
  }

  return (
    <div ref={shell} className="demo-shell" data-reveal>
      <div className="demo-switcher" role="group" aria-label="Choose a project demo">
        {demoChoices.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            data-demo={id}
            aria-pressed={activeDemo === id}
            aria-controls="project-demo-panel"
            onClick={() => chooseDemo(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div id="project-demo-panel" className="demo-panel" aria-busy={status?.loading || undefined}>
        <div key={activeDemo} className={selection ? "interaction-reveal" : undefined}>
          {Panel ? <Panel /> : <GatewiseDemo example={gatewise} />}
        </div>
      </div>
      {status && (
        <p role="status" className={status.loading ? "sr-only" : "demo-muted p-4"}>
          {status.loading ? "Loading project demo…" : <>
            The demo could not load. Select it again to retry or{" "}
            <Link className="underline" href={`/case-study/${status.id}`} prefetch={false}>read its case study</Link>.
          </>}
        </p>
      )}
    </div>
  );
}

type ReviewView = "change" | "risk" | "next";

function GatewiseDemo({ example }: { example: GatewiseExample }) {
  const [selectedView, setSelectedView] = useState<ReviewView | null>(null);
  const view = selectedView ?? "change";

  const views: { id: ReviewView; label: string }[] = [
    { id: "change", label: "Change" },
    { id: "risk", label: "Risk" },
    { id: "next", label: "Next steps" },
  ];

  return (
    <div className="gatewise-demo">
      <div className="demo-record">
        <span className="demo-record-label">Recorded review</span>
        <strong>kev · PR #174</strong>
        <span>Gatewise run #27</span>
        <a href={example.pullRequest} target="_blank" rel="noopener noreferrer">
          Read the pull request
        </a>
      </div>

      <div className="demo-output">
        <h3>Review a change</h3>
        <p className="demo-muted">
          Explore the recorded result. The controls change which part of the review is shown.
        </p>
        <div className="demo-segments" role="group" aria-label="Gatewise review detail">
          {views.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={view === id}
              aria-controls="gatewise-result"
              onClick={event => {
                if (id === view) return;
                setSelectedView(id);
                if (event.nativeEvent.isTrusted) trackDemoInteraction("gatewise");
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div id="gatewise-result" aria-live="polite">
          <div key={view} className={selectedView ? "gatewise-result interaction-reveal" : "gatewise-result"}>
            {view === "change" && (
              <>
                <span className="paper-label">What changed</span>
                <p>{example.change}</p>
              </>
            )}
            {view === "risk" && (
              <>
                <span className="paper-label">Gatewise decision</span>
                <p className="risk-rating">L2 <span>Moderate risk</span></p>
                <p>{example.decision}</p>
              </>
            )}
            {view === "next" && (
              <>
                <span className="paper-label">Recorded next steps</span>
                <ul className="next-step-list">
                  <li>Run extended CI.</li>
                  <li>Request maintainer review.</li>
                </ul>
                <p className="demo-muted">Both actions were proposed in run #27.</p>
              </>
            )}
          </div>
        </div>

        <DemoLinks caseStudyHref="/case-study/gatewise" sourceHref="https://github.com/ApexYash11/Gatewise" />
      </div>
    </div>
  );
}
