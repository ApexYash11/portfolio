import { useState } from "react";
import { trackDemoInteraction } from "@/components/portfolio-analytics";
import { DemoLinks } from "./demo-links";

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

export default function ClaimWiseDemo() {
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
            onClick={event => {
              if (id === activeQuestionId) return;
              setSelectedQuestion(id);
              if (event.nativeEvent.isTrusted) trackDemoInteraction("claimwise");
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
