"use client";

import { useState } from "react";
import type { ArchitectureStage } from "@/data/case-study-dossiers";

export function ArchitectureDiagram({ stages, evidenceLabel, note }: { stages: ArchitectureStage[]; evidenceLabel: string; note?: string }) {
  const [selectedId, setSelectedId] = useState(stages[0]?.id);
  const selected = stages.find(stage => stage.id === selectedId) ?? stages[0];

  if (!selected) return null;

  return (
    <section className="case-architecture" aria-labelledby="case-architecture-title">
      <div className="case-section-heading">
        <span className="paper-label">SYSTEM MAP</span>
        <h2 id="case-architecture-title">Follow the flow</h2>
        <p>Select a stage to see its role and how it connects to the next one.</p>
        {note && <p className="architecture-note">{note}</p>}
      </div>
      <ol className="architecture-flow" aria-label={`${evidenceLabel} architecture stages`}>
        {stages.map((stage, index) => (
          <li className="architecture-flow-item" key={stage.id}>
            <button
              type="button"
              className="architecture-stage"
              aria-pressed={selected.id === stage.id}
              aria-controls="architecture-detail"
              onClick={() => setSelectedId(stage.id)}
            >
              <span className="architecture-index">{String(index + 1).padStart(2, "0")}</span>
              <span>{stage.label}</span>
            </button>
            {index < stages.length - 1 && <span className="architecture-connector" aria-hidden="true">→</span>}
          </li>
        ))}
      </ol>
      <div id="architecture-detail" className="architecture-detail" aria-live="polite" aria-atomic="true">
        <span className="paper-label">STAGE {String(stages.findIndex(stage => stage.id === selected.id) + 1).padStart(2, "0")}</span>
        <h3>{selected.label}</h3>
        <p>{selected.detail}</p>
      </div>
    </section>
  );
}
