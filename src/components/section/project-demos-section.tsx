"use client";

import Link from "next/link";
import { useState } from "react";
import type { CaseStudy } from "@/data/case-studies";

type DemoId = "gatewise" | "stockiq" | "claimwise";
type GatewiseExample = Pick<NonNullable<CaseStudy["example"]>, "pullRequest" | "change" | "decision">;

const demoChoices: { id: DemoId; label: string }[] = [
  { id: "gatewise", label: "Gatewise" },
  { id: "stockiq", label: "StockIQ" },
  { id: "claimwise", label: "ClaimWise" },
];

export default function ProjectDemosSection({ gatewise }: { gatewise: GatewiseExample }) {
  const [selectedDemo, setSelectedDemo] = useState<DemoId | null>(null);
  const activeDemo = selectedDemo ?? "gatewise";

  return (
    <section id="demos" className="project-demos" aria-labelledby="demos-heading">
      <header className="demo-introduction">
        <div>
          <p className="paper-label">Three local prototypes</p>
          <h2 id="demos-heading">Try a project</h2>
        </div>
        <p>Illustrative data only. These demos make no external requests.</p>
      </header>

      <div className="demo-shell" data-reveal>
        <div className="demo-switcher" role="group" aria-label="Choose a project demo">
          {demoChoices.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={activeDemo === id}
              aria-controls="project-demo-panel"
              onClick={() => {
                if (id !== activeDemo) setSelectedDemo(id);
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div id="project-demo-panel" className="demo-panel">
          <div key={activeDemo} className={selectedDemo ? "interaction-reveal" : undefined}>
            {activeDemo === "gatewise" && <GatewiseDemo example={gatewise} />}
            {activeDemo === "stockiq" && <StockIQDemo />}
            {activeDemo === "claimwise" && <ClaimWiseDemo />}
          </div>
        </div>
      </div>
    </section>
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

const baselineForecast = [36, 38, 41, 43, 44, 47, 52];
const leadTimeDays = 14;
const safetyDays = 7;
const inventoryOnHand = 740;
const minimumOrderQuantity = 50;

function StockIQDemo() {
  const [averageDailyDemand, setAverageDailyDemand] = useState(43);
  const forecast = baselineForecast.map((units) =>
    Math.round((units * averageDailyDemand) / 43),
  );
  const targetStock = averageDailyDemand * (leadTimeDays + safetyDays);
  const unitsShort = Math.max(0, targetStock - inventoryOnHand);
  const reorderQuantity =
    unitsShort === 0
      ? 0
      : Math.ceil(unitsShort / minimumOrderQuantity) * minimumOrderQuantity;

  return (
    <div className="stockiq-demo">
      <div className="stockiq-controls">
        <div>
          <span className="paper-label">Inventory planning</span>
          <h3>Change the demand assumption</h3>
          <p className="demo-muted">
            Adjust average daily demand. The 7-day forecast and reorder quantity update together.
          </p>
          <label htmlFor="stockiq-demand" className="demand-label">
            Average demand <output htmlFor="stockiq-demand">{averageDailyDemand} units/day</output>
          </label>
          <input
            id="stockiq-demand"
            type="range"
            min="25"
            max="65"
            step="1"
            value={averageDailyDemand}
            onChange={(event) => setAverageDailyDemand(Number(event.currentTarget.value))}
          />
          <div className="range-limits" aria-hidden="true">
            <span>25 units/day</span>
            <span>65 units/day</span>
          </div>
        </div>

        <div className="stockiq-chart-wrap">
          <StockForecastChart forecast={forecast} />
          <p className="chart-caption">Illustrative forecast · units per day</p>
        </div>
      </div>

      <dl className="stockiq-results" aria-live="polite">
        <div>
          <dt>Stock on hand</dt>
          <dd>{inventoryOnHand.toLocaleString("en-US")} units</dd>
        </div>
        <div>
          <dt>Lead time + safety stock</dt>
          <dd>{leadTimeDays + safetyDays} days</dd>
        </div>
        <div className="reorder-result">
          <dt>Suggested reorder</dt>
          <dd>{reorderQuantity.toLocaleString("en-US")} units</dd>
        </div>
      </dl>
      <p className="formula-note">
        Target stock = demand × 21 days. Reorders round up to a 50-unit minimum order quantity.
      </p>

      <DemoLinks caseStudyHref="/case-study/stockiq" sourceHref="https://github.com/ApexYash11/StockIQ" />
    </div>
  );
}

function StockForecastChart({ forecast }: { forecast: number[] }) {
  const chartMaximum = Math.max(60, Math.ceil(Math.max(...forecast) / 10) * 10);
  const chartPoints = forecast.map((value, index) => ({
    x: 54 + index * 84,
    y: 180 - (value / chartMaximum) * 142,
  }));
  const linePoints = chartPoints.map(({ x, y }) => `${x},${y}`).join(" ");
  const firstPoint = chartPoints[0];
  const lastPoint = chartPoints[chartPoints.length - 1];
  const areaPath = `M ${firstPoint.x} 180 L ${linePoints.replaceAll(" ", " L ")} L ${lastPoint.x} 180 Z`;

  return (
    <svg
      className="stockiq-chart"
      viewBox="0 0 640 230"
      role="img"
      aria-labelledby="stockiq-chart-title stockiq-chart-description"
    >
      <title id="stockiq-chart-title">Seven-day demand forecast</title>
      <desc id="stockiq-chart-description">
        Daily unit forecast: {forecast.map((value, index) => `day ${index + 1}, ${value} units`).join("; ")}.
      </desc>
      {[0, chartMaximum / 2, chartMaximum].map((value) => {
        const y = 180 - (value / chartMaximum) * 142;
        return (
          <g key={value} className="chart-gridline">
            <line x1="48" x2="620" y1={y} y2={y} />
            <text x="40" y={y + 4} textAnchor="end">{value}</text>
          </g>
        );
      })}
      <path d={areaPath} className="chart-area" />
      <polyline points={linePoints} className="chart-line" />
      {chartPoints.map(({ x, y }, index) => (
        <g key={index} className="chart-point">
          <circle cx={x} cy={y} r="4" />
          <text x={x} y="207" textAnchor="middle">D{index + 1}</text>
        </g>
      ))}
    </svg>
  );
}

type CoverageQuestionId = "physiotherapy" | "pre-existing" | "emergency";

type PolicyEvidence = {
  name: string;
  answer: string;
  section: string;
  excerpt: string;
};

type CoverageQuestion = {
  label: string;
  question: string;
  policies: readonly [PolicyEvidence, PolicyEvidence];
};

const coverageQuestions = {
  physiotherapy: {
    label: "Outpatient physiotherapy",
    question: "Are outpatient physiotherapy sessions covered?",
    policies: [
      {
        name: "Illustrative policy A",
        answer: "No outpatient benefit",
        section: "Outpatient care",
        excerpt:
          "Outpatient physiotherapy is not covered. Rehabilitation after an inpatient stay is covered for up to 10 sessions.",
      },
      {
        name: "Illustrative policy B",
        answer: "Covered up to ₹12,000 per year",
        section: "Rehabilitation benefit",
        excerpt:
          "Outpatient physiotherapy is covered up to ₹12,000 per policy year when prescribed by a network physician.",
      },
    ],
  },
  "pre-existing": {
    label: "Pre-existing conditions",
    question: "When does cover begin for a pre-existing condition?",
    policies: [
      {
        name: "Illustrative policy A",
        answer: "After 36 months",
        section: "Waiting period",
        excerpt:
          "A pre-existing disease is covered after 36 months of continuous coverage, subject to the terms of this policy.",
      },
      {
        name: "Illustrative policy B",
        answer: "After 24 months",
        section: "Pre-existing conditions",
        excerpt:
          "A pre-existing condition is covered after a 24-month waiting period from the policy start date.",
      },
    ],
  },
  emergency: {
    label: "Accident emergency care",
    question: "Is emergency inpatient care after an accident covered?",
    policies: [
      {
        name: "Illustrative policy A",
        answer: "Covered up to the annual sum insured",
        section: "Emergency hospitalization",
        excerpt:
          "Emergency hospitalization after an accidental injury is covered up to the annual sum insured, subject to policy exclusions.",
      },
      {
        name: "Illustrative policy B",
        answer: "Covered; notify within 48 hours",
        section: "Accidental injury",
        excerpt:
          "Accidental injury requiring inpatient admission is covered up to the plan's annual limit. Notify the insurer within 48 hours.",
      },
    ],
  },
} satisfies Record<CoverageQuestionId, CoverageQuestion>;

const coverageQuestionIds: CoverageQuestionId[] = [
  "physiotherapy",
  "pre-existing",
  "emergency",
];

function ClaimWiseDemo() {
  const [selectedQuestion, setSelectedQuestion] =
    useState<CoverageQuestionId | null>(null);
  const activeQuestionId = selectedQuestion ?? "physiotherapy";
  const activeQuestion = coverageQuestions[activeQuestionId];

  return (
    <div className="claimwise-demo">
      <div className="claimwise-intro">
        <div>
          <span className="paper-label">Policy comparison</span>
          <h3>Ask a coverage question</h3>
          <p className="demo-muted">
            Choose a question to highlight the matching clause in both sample policies.
          </p>
        </div>
        <p className="illustrative-notice">Fictional policy language. Not coverage advice.</p>
      </div>

      <div className="demo-segments claimwise-questions" role="group" aria-label="Choose a sample coverage question">
        {coverageQuestionIds.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={activeQuestionId === id}
            aria-controls="claimwise-evidence"
            onClick={() => {
              if (id !== activeQuestionId) setSelectedQuestion(id);
            }}
          >
            {coverageQuestions[id].label}
          </button>
        ))}
      </div>

      <div id="claimwise-evidence">
        <div key={activeQuestionId} className={selectedQuestion ? "interaction-reveal" : undefined}>
          <h4 className="claimwise-question">{activeQuestion.question}</h4>
          <div className="claimwise-policies">
            {activeQuestion.policies.map((policy) => (
              <article key={policy.name} className="policy-card">
                <div className="policy-card-heading">
                  <h4>{policy.name}</h4>
                  <span className="paper-label">{policy.section}</span>
                </div>
                <p className="policy-answer">{policy.answer}</p>
                <blockquote className="policy-evidence">
                  <span className="paper-label">Highlighted clause · illustrative</span>
                  <p>{policy.excerpt}</p>
                </blockquote>
              </article>
            ))}
          </div>
        </div>
      </div>

      <DemoLinks caseStudyHref="/case-study/claimwise" sourceHref="https://github.com/ApexYash11/Claimwise" />
    </div>
  );
}

function DemoLinks({ caseStudyHref, sourceHref }: { caseStudyHref: string; sourceHref: string }) {
  return (
    <div className="demo-links">
      <Link href={caseStudyHref}>Read case study</Link>
      <a href={sourceHref} target="_blank" rel="noopener noreferrer">
        View source
      </a>
    </div>
  );
}
