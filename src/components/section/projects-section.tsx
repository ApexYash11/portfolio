/* eslint-disable @next/next/no-img-element */
import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";
import { projectImage, thumbnailWidths } from "@/lib/project-media";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const demoProjectIds = new Set(["gatewise", "stockiq", "claimwise"]);

export default function ProjectsSection() {
  const selected: React.ReactElement[] = [];
  const archive: React.ReactElement[] = [];
  for (const project of DATA.projects) {
    const featured = "featured" in project && project.featured;
    const caseStudy = project.links.find(link => link.type === "Case Study");
    const demoId = caseStudy?.href.split("/").pop();
    if ("homepageSummary" in project && caseStudy) {
      const thumbnail = "homepageThumbnail" in project ? project.homepageThumbnail : undefined;
      selected.push(
        <article key={project.href} id={`project-${caseStudy.href.split("/").pop()}`}
          className="project-brief" data-reveal>
          <img
            src={thumbnail ? projectImage(thumbnail, 176) : project.image}
            srcSet={thumbnail ? thumbnailWidths.map(width => `${projectImage(thumbnail, width)} ${width}w`).join(", ") : undefined}
            sizes="clamp(72px, 17vw, 176px)"
            alt=""
            width={176}
            height={99}
            loading="lazy"
            decoding="async"
          />
          <div>
            <h3>{project.title}</h3>
            <p>{project.homepageSummary}</p>
            <Link href={caseStudy.href} className="hero-link" aria-label={`Read the ${project.title} case study`}>
              Read case study <ArrowRight size={15} aria-hidden />
            </Link>
            {demoId && demoProjectIds.has(demoId) && (
              <Link href={`/?demo=${demoId}#demos`} data-demo-link={demoId} className="hero-link" aria-label={`Try the ${project.title} demo`}>
                Try demo <ArrowRight size={15} aria-hidden />
              </Link>
            )}
          </div>
        </article>
      );
      continue;
    }
    const list = featured ? selected : archive;
    list.push(
      <ProjectCard
        key={project.href}
        featured={featured}
        title={project.title}
        href={project.href}
        demoId={demoId && demoProjectIds.has(demoId) ? demoId : undefined}
        description={project.description}
        dates={project.dates}
        tags={project.technologies}
        image={project.image}
        homepagePoster={"homepagePoster" in project ? project.homepagePoster : undefined}
        video={project.video}
        mediaAspectRatio={project.mediaAspectRatio}
        links={project.links}
      />
    );
  }

  return (
    <section id="projects" aria-labelledby="projects-heading">
      <header className="project-introduction">
        <h2 id="projects-heading" data-reveal>Projects</h2>
      </header>
      <div className="project-list">{selected}</div>
      {archive.length > 0 && (
        <details className="project-archive">
          <summary>
            <span className="archive-show">Show all {DATA.projects.length} projects</span>
            <span className="archive-hide">Show selected projects only</span>
          </summary>
          <div className="project-list">{archive}</div>
        </details>
      )}
    </section>
  );
}
