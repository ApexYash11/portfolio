/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import Link from "next/link";
import Markdown from "react-markdown";
import ContactSection from "@/components/section/contact-section";
import SupportSection from "@/components/section/support-section";
import StatsSection from "@/components/section/stats-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import OpenSourceSection from "@/components/section/open-source-section";
import { allPosts } from "content-collections";
import { CalEmbedInit } from "@/components/cal-embed-init";
import { BlogCard } from "@/components/blog/blog-card";
import { ArrowUp, ArrowUpRight, Download } from "lucide-react";

export default async function Page() {
  const sortedPosts = [...allPosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
  const [firstName, ...lastName] = DATA.name.split(" ");
  const latestPosts = sortedPosts.slice(0, 3);

  return (
    <main className="portfolio">
      <CalEmbedInit />
      <section id="hero" className="paper-hero" aria-labelledby="hero-name">
        <div className="hero-intro">
          <span className="paper-label availability">Open to work</span>
          <h1 id="hero-name">{firstName} <em>{lastName.join(" ")}</em></h1>
          <p className="hero-description">{DATA.description}</p>
          <p className="text-muted-foreground">Open to AI/backend internships.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button
              data-cal-link="yash-maheshwari-qklkhu/30min"
              data-cal-config={JSON.stringify({ layout: "month_view" })}
              className="h-11 rounded-sm px-5"
            >
              Schedule a Call <ArrowUpRight aria-hidden />
            </Button>
            <a className="hero-link" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              Download Resume <Download size={15} aria-hidden />
            </a>
            <a className="hero-link" href={`mailto:${DATA.contact.email}`}>Email</a>
          </div>
        </div>
        <figure className="hero-portrait">
          <img src={DATA.avatarUrl} width="400" height="400" fetchPriority="high" alt={`${DATA.name} at his desk`} />
          <figcaption className="paper-label"><span>WSP AI Intern</span><span>B.Tech 2027</span></figcaption>
          <div className="portrait-socials">
            {Object.values(DATA.contact.social).filter(social => social.navbar).map(social => (
              <a key={social.name} aria-label={social.name} href={social.url} target="_blank" rel="noopener noreferrer">
                <social.icon className="size-4" />
              </a>
            ))}
          </div>
        </figure>
      </section>
      <section id="about" className="about-layout">
        <h2>About</h2>
        <div className="bio-prose"><Markdown>{DATA.summary}</Markdown></div>
      </section>
      <ProjectsSection />
      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade inView>
            <h2 className="text-xl font-bold tracking-tight">Work Experience</h2>
          </BlurFade>
          <BlurFade inView delay={0.08}>
            <WorkSection />
          </BlurFade>
        </div>
      </section>
      <section id="open-source" className="pt-4">
        <BlurFade inView>
          <OpenSourceSection />
        </BlurFade>
      </section>
      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade inView>
            <h2 className="text-xl font-bold tracking-tight">Education</h2>
          </BlurFade>
          <div className="flex flex-col gap-8">
            {DATA.education.map((education, index) => (
              <BlurFade
                key={education.school}
                inView
                delay={index * 0.05}
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 justify-between group">
                  <div className="flex items-center gap-x-3 min-w-0 grow basis-[15rem]">
                    {education.logoUrl ? (
                      <img
                        src={education.logoUrl}
                        alt={education.school}
                        className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none"
                      />
                    ) : (
                      <div className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-muted flex-none" />
                    )}
                    <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                      <div className="leading-snug font-semibold">
                        {education.school}
                      </div>
                      <div className="font-sans text-sm text-muted-foreground">
                        {education.degree}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground sm:text-right shrink-0 ml-11 sm:ml-0">
                    <span>
                      {education.start} - {education.end}
                    </span>
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade inView>
            <h2 className="text-xl font-bold tracking-tight">Skills</h2>
          </BlurFade>
          <BlurFade inView delay={0.08}>
            <div className="flex flex-wrap gap-2">
              {DATA.skillGroups.map((group) => (
                <div key={group.title} className="w-full">
                  <div className="mb-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <h3 className="text-sm font-semibold tracking-tight text-muted-foreground">
                      {group.title}
                    </h3>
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
                        className="group flex items-center gap-2 rounded-lg border border-border/70 bg-card/40 h-9 px-3 transition-colors hover:border-primary/40 hover:bg-card"
                      >
                        {skill.icon && (
                          <skill.icon
                            className="size-4 rounded overflow-hidden object-contain transition-transform group-hover:scale-110"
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
          </BlurFade>
        </div>
      </section>
      <StatsSection />
      <ContactSection />
      <section id="support">
        <BlurFade inView>
          <SupportSection />
        </BlurFade>
      </section>

      <section id="writing">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade inView>
            <h2 className="text-xl font-bold tracking-tight">Latest Writing</h2>
          </BlurFade>
          <div className="writing-list">
            {latestPosts.map((post, idx) => {
              const slug = post._meta.path.replace(/\.mdx$/, "");
              return (
                <BlurFade key={slug} inView delay={idx * 0.05}>
                  <BlogCard
                    title={post.title}
                    summary={post.summary}
                    readTime={post.readTime}
                    slug={slug}
                    className="h-full"
                  />
                </BlurFade>
              );
            })}
          </div>
          <BlurFade inView delay={0.08}>
            <Link
              href="/blog"
              className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              View all posts <ArrowUpRight className="ml-1 size-3.5" />
            </Link>
          </BlurFade>
        </div>
      </section>

      <footer id="footer" className="paper-footer">
        <div className="footer-main">
          <div className="min-w-0">
            <p className="footer-name">{firstName} <em>{lastName.join(" ")}</em></p>
            <a className="footer-email" href={`mailto:${DATA.contact.email}`}>
              {DATA.contact.email}
            </a>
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
          <a href="#top">Back to top <ArrowUp size={15} aria-hidden /></a>
        </div>
      </footer>
    </main>
  );
}
