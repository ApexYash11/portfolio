import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";

export default function ProjectsSection() {
  const selected: React.ReactElement[] = [];
  const archive: React.ReactElement[] = [];
  for (const project of DATA.projects) {
    const featured = "featured" in project && project.featured;
    const list = featured || ("selected" in project && project.selected) ? selected : archive;
    list.push(
      <ProjectCard
        key={project.href}
        featured={featured}
        title={project.title}
        href={project.href}
        description={project.description}
        dates={project.dates}
        tags={project.technologies}
        image={project.image}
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
