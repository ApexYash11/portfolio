export interface ArchitectureStage {
  id: string;
  label: string;
  detail: string;
}

export interface CaseStudyDossier {
  problem: string;
  choices: { title: string; detail: string }[];
  outcome: string;
  demoNote: string;
  architectureNote?: string;
  stages: ArchitectureStage[];
  evidence: { label: string; href: string }[];
}

export const caseStudyDossiers: Record<string, CaseStudyDossier> = {
  gatewise: {
    problem:
      "Pull request text can try to steer an automated review. Gatewise must treat it as untrusted while leaving maintainers an inspectable review trail.",
    choices: [
      {
        title: "Keep PR text outside the instructions",
        detail:
          "Keep PR content in an untrusted input boundary: more explicit handling, with less room for prompt injection.",
      },
      {
        title: "Use typed, versioned decisions",
        detail:
          "Six versioned questions make decisions comparable across rubric changes; provider failures remain visible instead of becoming safe-looking defaults.",
      },
      {
        title: "Plan before a person acts",
        detail:
          "Record proposed actions separately from token-gated execution. The extra step keeps PR input from changing a repository directly.",
      },
    ],
    outcome:
      "Recorded review: Gatewise run #27 classified kev PR #174 as a bug fix at L2 / moderate risk, and proposed extended CI plus maintainer review. The dashboard keeps decisions and planned actions inspectable.",
    demoNote:
      "Recorded review replay; controls change the displayed record without calling a model or GitHub.",
    architectureNote: "Recorded Gatewise review flow; the portfolio panel replays a saved result.",
    stages: [
      { id: "webhook", label: "Webhook", detail: "A verified, deduplicated GitHub event starts a review run." },
      { id: "context", label: "PR context", detail: "The context builder keeps pull request text in an untrusted-input compartment." },
      { id: "questions", label: "Typed questions", detail: "Six versioned questions are sent through the decision-provider boundary." },
      { id: "plan", label: "Action plan", detail: "A deterministic router records proposed checks and reviews; applying them is a separate token-gated step." },
      { id: "audit", label: "Audit record", detail: "Runs, decisions, and planned actions are persisted for dashboard inspection." },
    ],
    evidence: [
      { label: "Gatewise project README", href: "https://github.com/ApexYash11/Gatewise/blob/main/README.md" },
      { label: "Recorded PR #174 review", href: "https://github.com/jaredpalmer/kev/pull/174/files" },
      { label: "Recorded dashboard result", href: "https://github.com/ApexYash11/Gatewise/blob/8b7987c9ca4be78c6f41d04b735f89e25225fc02/docs/images/04-review-result.png" },
    ],
  },
  stockiq: {
    problem:
      "StockIQ turns uneven SKU history into an uncertain forecast, then allocates demand across warehouses without losing vendor constraints.",
    choices: [
      {
        title: "Route each SKU by available history",
        detail:
          "Use SARIMAX when history allows, then history or naive fallbacks. Output labels keep fallback choices auditable, though sparse SKUs get simpler forecasts.",
      },
      {
        title: "Normalize warehouse shares",
        detail:
          "Allocate by orders, inventory, or an equal split, then apply a minimum share and renormalize. The floor avoids zero-share warehouses while preserving totals.",
      },
      {
        title: "Keep output reviewable",
        detail:
          "Keep results in notebooks and CSVs for review. A package, test suite, and FastAPI wrapper are documented next steps, not shipped services.",
      },
    ],
    outcome:
      "The documented notebook produces weekly P10/P50/P90 forecasts, SKU routes, warehouse shares, MOQ-aware reorder decisions, and CSV review artifacts.",
    demoNote:
      "Illustrative sample only: the slider changes a fixed-input reorder calculation and is separate from StockIQ’s notebook.",
    architectureNote: "Documented notebook pipeline; the slider is an illustrative sample, not a live model.",
    stages: [
      { id: "inputs", label: "CSV inputs", detail: "Orders, inventory events, vendors, and campaigns are generated or supplied as CSV data." },
      { id: "aggregate", label: "Weekly demand", detail: "Order history is aggregated by SKU into weekly demand observations." },
      { id: "route", label: "SKU routing", detail: "A deterministic route selects SARIMAX, history, or naive fallback based on available data." },
      { id: "forecast", label: "Forecast range", detail: "The forecasting notebook produces P10/P50/P90 estimates and prediction intervals." },
      { id: "allocate", label: "Warehouse shares", detail: "Demand is split by historical or inventory shares, with a minimum floor and renormalization." },
      { id: "decide", label: "Reorder + artifacts", detail: "The reorder logic applies lead time and MOQ; decision tables and diagnostic CSVs support review. COD intelligence is a separate documented path." },
    ],
    evidence: [
      { label: "StockIQ README: architecture and runbook", href: "https://github.com/ApexYash11/StockIQ/blob/main/README.md" },
      { label: "Forecasting notebook", href: "https://github.com/ApexYash11/StockIQ/blob/main/notebooks/forecasting_v2.ipynb" },
      { label: "Allocation and reorder notebook", href: "https://github.com/ApexYash11/StockIQ/blob/main/notebooks/sku_mapping_and_reorder_engine.ipynb" },
    ],
  },
  claimwise: {
    problem:
      "Policy wording varies by provider. Useful comparisons need to show relevant clauses beside normalized coverage terms.",
    choices: [
      {
        title: "Separate extraction, analysis, and retrieval",
        detail:
          "Separate extraction from analysis and retrieval so document-processing failures are easier to locate.",
      },
      {
        title: "Normalize before comparing",
        detail:
          "Map details to shared fields for side-by-side comparison, while keeping each provider’s source wording in view.",
      },
      {
        title: "Put a provider boundary around model calls",
        detail:
          "A shared model interface allows provider routing, at the cost of extra integrations and operational complexity.",
      },
    ],
    outcome:
      "The local demo compares fictional policy clauses. Its architecture below is illustrative; the demo does not run the described policy services.",
    demoNote:
      "Fictional policies and clauses; no retrieval or model calls. This sample illustrates evidence-first comparison, not coverage advice.",
    architectureNote: "Illustrative architecture based on the project description; no live services are connected.",
    stages: [
      { id: "upload", label: "Policy upload", detail: "A user supplies a policy document to the described application." },
      { id: "extract", label: "Extract + normalize", detail: "OCR and structured analysis produce normalized coverage fields for comparison." },
      { id: "retrieve", label: "Retrieve passages", detail: "A question retrieves relevant policy chunks so the answer can be tied to source text." },
      { id: "compare", label: "Compare evidence", detail: "Aligned fields and cited passages support a side-by-side policy view and follow-up answers." },
    ],
    evidence: [
      { label: "ClaimWise project source", href: "https://github.com/ApexYash11/Claimwise" },
      { label: "Portfolio comparison demo source", href: "https://github.com/ApexYash11/portfolio/blob/main/src/components/section/project-demos/claimwise-demo.tsx" },
      { label: "Portfolio case study record", href: "https://github.com/ApexYash11/portfolio/blob/main/src/data/case-studies.ts" },
    ],
  },
};
