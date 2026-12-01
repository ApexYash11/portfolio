import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";

export default function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-heading">
      <header className="project-introduction">
        <h2 id="projects-heading">My Projects</h2>
        <div>
          <h3>Check out my latest work</h3>
          <p>From autonomous AI agents to RAG pipelines and forecasting systems, here&apos;s what I&apos;ve been building.</p>
        </div>
      </header>
      <div className="projects-grid">
        {DATA.projects.map(project => (
          <ProjectCard
            key={project.title}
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
