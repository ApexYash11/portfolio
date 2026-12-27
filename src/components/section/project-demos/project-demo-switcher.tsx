"use client";

import { useRef, useState, type ComponentType } from "react";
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
  const [status, setStatus] = useState<"loading" | "unavailable" | null>(null);
  const latestRequest = useRef(0);
  const activeDemo = selection?.id ?? "gatewise";
  const Panel = selection?.Panel;

  async function selectDemo(id: DemoId) {
    const request = ++latestRequest.current;
    if (id === activeDemo || id === "gatewise") {
      if (id !== activeDemo) setSelection({ id });
      setStatus(null);
      return;
    }

    setStatus("loading");
    try {
      const { default: SelectedPanel } = await loadDemo[id]();
      if (latestRequest.current !== request) return;
      setSelection({ id, Panel: SelectedPanel });
      setStatus(null);
    } catch {
      if (latestRequest.current === request) setStatus("unavailable");
    }
  }

  return (
    <div className="demo-shell" data-reveal>
      <div className="demo-switcher" role="group" aria-label="Choose a project demo">
        {demoChoices.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={activeDemo === id}
            aria-controls="project-demo-panel"
            onClick={() => void selectDemo(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div id="project-demo-panel" className="demo-panel" aria-busy={status === "loading" || undefined}>
        <div key={activeDemo} className={selection ? "interaction-reveal" : undefined}>
          {Panel ? <Panel /> : <GatewiseDemo example={gatewise} />}
        </div>
      </div>
      {status && (
        <p role="status" className={status === "loading" ? "sr-only" : "demo-muted p-4"}>
          {status === "loading" ? "Loading project demo…" : "The demo could not load. Select it again to retry."}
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
              onClick={() => {
                if (id !== view) setSelectedView(id);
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
