import { ProjectImage, ProjectVideo } from "./project-card-media";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Markdown from "react-markdown";
import { ArrowRight } from "lucide-react";

interface Props {
  featured?: boolean;
  title: string;
  href?: string;
  demoId?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  image?: string;
  homepagePoster?: string;
  video?: string;
  mediaAspectRatio?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
}

export function ProjectCard({
  featured,
  title,
  href,
  demoId,
  description,
  dates,
  tags,
  image,
  homepagePoster,
  video,
  mediaAspectRatio,
  links,
  className,
}: Props) {
  const aspectRatio = mediaAspectRatio || "16 / 9";
  const caseStudy = links?.find(link => link.type === "Case Study");
  const destination = caseStudy?.href ?? href;

  return (
    <article id={caseStudy ? `project-${caseStudy.href.split("/").pop()}` : undefined}
      data-reveal className={cn("project-entry", featured && "project-feature", !video && "project-still", className)}>
      <div className="project-media">
        {video ? (
          <ProjectVideo src={video} poster={image} homepagePoster={homepagePoster} alt={title} aspectRatio={aspectRatio} />
        ) : (
          <ProjectImage src={image || ""} alt={title} aspectRatio={aspectRatio} />
        )}
      </div>
      <div className="project-story">
        <header className="project-heading">
          {dates && <p className="paper-label">{dates}</p>}
          <h3>{destination ? (
            <Link href={destination} aria-label={`${title} ${caseStudy ? "case study" : "repository"}`}
              target={caseStudy ? undefined : "_blank"} rel={caseStudy ? undefined : "noopener noreferrer"}>
              {title}<ArrowRight aria-hidden />
            </Link>
          ) : title}</h3>
        </header>
        <div className="project-copy"><Markdown>{description}</Markdown></div>
        <ul className="project-tags" aria-label="Technologies">
          {tags.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
        <div className="project-actions">
          {demoId && (
            <a href={`/?demo=${demoId}#demos`} data-demo-link={demoId} aria-label={`Try the ${title} demo`}>
              Try demo <ArrowRight aria-hidden />
            </a>
          )}
          {links?.map(link => {
            const external = /^https?:/.test(link.href);
            return (
              <Link key={link.href} href={link.href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
                <span aria-hidden="true">{link.icon}</span>{link.type === "Case Study" ? "Read case study" : link.type}
              </Link>
            );
          })}
        </div>
      </div>
    </article>
  );
}
