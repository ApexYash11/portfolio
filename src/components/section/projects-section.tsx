import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";

export default function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-heading">
      <header className="project-introduction">
        <h2 id="projects-heading" data-reveal>Projects</h2>
      </header>
      <div className="project-list">
        {DATA.projects.map(project => (
          <ProjectCard
            key={project.title}
            featured={"featured" in project && project.featured}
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
        ))}
      </div>
    </section>
  );
}
