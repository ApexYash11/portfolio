/* eslint-disable @next/next/no-img-element */
import PortfolioMotion from "@/components/motion/portfolio-motion";
import { DATA } from "@/data/resume";
import { getCaseStudy } from "@/data/case-studies";
import Link from "next/link";
import { Activity } from "react";
import Markdown from "react-markdown";
import ContactSection from "@/components/section/contact-section";
import StatsSection from "@/components/section/stats-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import OpenSourceSection from "@/components/section/open-source-section";
import ProjectDemosSection from "@/components/section/project-demos-section";
import { allPosts } from "content-collections";
import { BlogCard } from "@/components/blog/blog-card";
import { ArrowUp, ArrowUpRight, Coffee, Download } from "lucide-react";

export const metadata = {
  title: { absolute: "Yash Maheshwari | AI/ML Engineer Building Agentic AI" },
  description:
    "Explore Yash Maheshwari’s work in agentic AI, backend infrastructure, and RAG systems, plus selected projects, open-source contributions, and writing.",
  openGraph: {
    title: "Yash Maheshwari | AI/ML Engineer Building Agentic AI",
    description:
      "Explore Yash Maheshwari’s work in agentic AI, backend infrastructure, and RAG systems, plus selected projects, open-source contributions, and writing.",
  },
  twitter: {
    title: "Yash Maheshwari | AI/ML Engineer Building Agentic AI",
    description:
      "Explore Yash Maheshwari’s work in agentic AI, backend infrastructure, and RAG systems, plus selected projects, open-source contributions, and writing.",
  },
  verification: { google: "Us9Muu9OcQuE-eGeENAVlbBd0ZsDd6jo9oFdPYXtlzQ" },
};

export default async function Page() {
  const sortedPosts = [...allPosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
  const [firstName, ...lastName] = DATA.name.split(" ");
  const latestPosts = sortedPosts.slice(0, 3);
  const gatewise = getCaseStudy("gatewise")?.example;
  if (!gatewise) throw new Error("Gatewise's recorded review example is required for its demo.");

  return (
    <main className="portfolio">
      <PortfolioMotion />
      <section id="hero" className="paper-hero" aria-labelledby="hero-name">
        <div className="hero-intro" data-reveal>
          <span className="availability">Open to AI and backend internships</span>
          <h1 id="hero-name">{firstName} <em>{lastName.join(" ")}</em></h1>
          <p className="hero-description">
            Hey, I’m Yash. Surat is home, and I’m in Bangalore these days. Glad you’re here.
          </p>
          <p className="hero-builds">
            I build agentic AI systems, backend services, and retrieval workflows.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a className="hero-link" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              Download Resume <Download size={15} aria-hidden />
            </a>
          </div>
        </div>
        <figure className="hero-portrait" data-reveal>
          <img src={DATA.avatarUrl} width="400" height="400" fetchPriority="high" alt={`${DATA.name} at his desk`} />
          <figcaption className="paper-label"><span>WSP AI Intern</span><span>B.Tech 2027</span></figcaption>
          <div className="portrait-socials">
            {Object.values(DATA.contact.social).filter(social => social.navbar).map(social => (
              <a key={social.name} aria-label={social.name} href={social.url} target="_blank" rel="noopener noreferrer">
                <span aria-hidden="true"><social.icon className="size-4" /></span>
              </a>
            ))}
          </div>
        </figure>
      </section>
      <section id="about" className="about-layout">
        <h2>About</h2>
        <div className="bio-prose" data-reveal><Markdown>{DATA.summary}</Markdown></div>
      </section>
      <Activity mode="visible"><ProjectsSection /></Activity>
      <Activity mode="visible">
        <ProjectDemosSection gatewise={{ pullRequest: gatewise.pullRequest, change: gatewise.change, decision: gatewise.decision }} />
      </Activity>
      <section id="work" className="section-rail">
        <h2>Work experience</h2>
        <WorkSection />
      </section>
      <section id="writing" className="section-rail">
        <h2>Latest writing</h2>
        <div>
          <div className="writing-list">
            {latestPosts.map(post => {
              const slug = post._meta.path.replace(/\.mdx$/, "");
              return (
                <div key={slug} data-reveal>
                  <BlogCard title={post.title} summary={post.summary} readTime={post.readTime} slug={slug} />
                </div>
              );
            })}
          </div>
          <Link href="/blog" className="hero-link mt-3 w-fit">
            View all posts <ArrowUpRight size={15} aria-hidden />
          </Link>
        </div>
      </section>
      <section id="open-source">
        <Activity mode="visible"><OpenSourceSection /></Activity>
      </section>
      <section id="background" className="section-rail" aria-labelledby="background-title">
        <h2 id="background-title">Background</h2>
        <details className="background-disclosure">
          <summary>
            Education, skills, and GitHub activity
            <span className="background-hint">Open background details</span>
          </summary>
          <div className="background-content">
            <section id="education" className="background-subsection">
              <h3>Education</h3>
              <div className="flex flex-col gap-6">
                {DATA.education.map(education => (
                  <div key={education.school} data-reveal className="flex flex-wrap items-center gap-x-3 gap-y-1 justify-between">
                    <div className="flex items-center gap-x-3 min-w-0 grow basis-[15rem]">
                      {education.logoUrl ? (
                        <img
                          src={education.logoUrl}
                          alt=""
                          loading="lazy"
                          className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none"
                        />
                      ) : (
                        <div className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-muted flex-none" />
                      )}
                      <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                        <div className="leading-snug font-semibold">{education.school}</div>
                        <div className="font-sans text-sm text-muted-foreground">{education.degree}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground sm:text-right shrink-0 ml-11 sm:ml-0">
                      <span>{education.start} - {education.end}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
            <section id="skills" className="background-subsection">
              <h3>Skills</h3>
              <div className="flex flex-col gap-6">
                {DATA.skillGroups.map(group => (
                  <div key={group.title} data-reveal>
                    <div className="mb-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <h4 className="text-sm font-semibold tracking-tight text-muted-foreground">
                        {group.title}
                      </h4>
                      {"caseStudy" in group && (
                        <Link href={group.caseStudy.href} className="inline-flex items-center gap-1 text-sm text-primary underline underline-offset-4">
                          {group.caseStudy.label}<ArrowUpRight size={14} aria-hidden />
                        </Link>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <div
                          key={skill.name}
                          className="flex items-center gap-2 border-b border-border py-1 pr-3"
                        >
                          {skill.icon && (
                            <skill.icon
                              aria-hidden="true"
                              className="size-4 rounded overflow-hidden object-contain"
                              style={skill.color ? { color: skill.color, fill: skill.color } : undefined}
                            />
                          )}
                          <span className="text-foreground text-sm">{skill.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
            <StatsSection />
          </div>
        </details>
      </section>

      <ContactSection />
      <footer id="footer" className="paper-footer">
        <div className="footer-main">
          <div className="min-w-0">
            <p className="footer-name">{firstName} <em>{lastName.join(" ")}</em></p>
          </div>
          <nav aria-label="Social profiles" className="footer-profiles">
            {Object.values(DATA.contact.social).filter(social => social.navbar).map(social => (
              <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer">
                {social.name}<ArrowUpRight size={15} aria-hidden />
              </a>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} {DATA.name}</small>
          <a id="support" href="https://buymeacoffee.com/ApexYash11" target="_blank" rel="noopener noreferrer">
            <Coffee size={16} aria-hidden /> Buy me a coffee
          </a>
          <a href="#top">Back to top <ArrowUp size={15} aria-hidden /></a>
        </div>
      </footer>
    </main>
  );
}
