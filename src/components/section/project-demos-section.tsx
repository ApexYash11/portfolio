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
        <p>Illustrative data only. These demos make no external requests.</p>
      </header>
      <ProjectDemoSwitcher gatewise={gatewise} />
    </section>
  );
}
