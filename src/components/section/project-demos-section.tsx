import Link from "next/link";
import type { CaseStudy } from "@/data/case-studies";
import { ProjectDemoSwitcher } from "./project-demos/project-demo-switcher";

export type GatewiseExample = Pick<NonNullable<CaseStudy["example"]>, "pullRequest" | "change" | "decision">;

export default function ProjectDemosSection({ gatewise }: { gatewise: GatewiseExample }) {
  return (
    <section id="demos" className="project-demos" aria-labelledby="demos-heading">
      <header className="demo-introduction">
        <div>
          <p className="paper-label">Three local prototypes</p>
          <h2 id="demos-heading">Try a project</h2>
        </div>
        <p>Illustrative data only. These demos use local sample data. We measure which demo is used, not choices or inputs.</p>
      </header>
      <noscript>
        <p className="demo-muted pb-4">
          Interactive demos require JavaScript. Explore the{" "}
          <Link className="underline" href="/case-study/gatewise" prefetch={false}>Gatewise</Link>,{" "}
          <Link className="underline" href="/case-study/stockiq" prefetch={false}>StockIQ</Link>, and{" "}
          <Link className="underline" href="/case-study/claimwise" prefetch={false}>ClaimWise</Link> case studies.
        </p>
      </noscript>
      <ProjectDemoSwitcher gatewise={gatewise} />
    </section>
  );
}
