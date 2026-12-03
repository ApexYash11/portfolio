import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import { DATA } from "@/data/resume";
import { ChevronLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getCaseStudy, getAllCaseStudySlugs } from "@/data/case-studies";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  const title = `${study.title} — Case Study`;
  const url = `/case-study/${slug}`;
  const project = DATA.projects.find((item) => item.links.some((link) => link.href === url));
  const image = project?.image || "/og-image.jpg";
  return {
    title,
    description: study.summary,
    alternates: { canonical: url },
    openGraph: { title, description: study.summary, url, type: "article", authors: [DATA.url], images: [image] },
    twitter: { title, description: study.summary, card: "summary_large_image", images: [image] },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    notFound();
  }
  const project = DATA.projects.find(item => "homepageSummary" in item &&
    item.links.some(link => link.href === `/case-study/${slug}`));

  return (
    <section id="case-study">
      <div className="mx-auto w-full max-w-4xl">
        <a
          href={`/#project-${slug}`}
          className="hero-link mb-6 w-fit text-primary"
        >
          <ChevronLeft className="size-4" aria-hidden />
          Back to projects
        </a>

        <div className="flex flex-col gap-4 mb-8">
          <h1 className="font-semibold text-3xl md:text-4xl tracking-tighter leading-tight">
            {study.title}
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {project?.description ?? study.summary}
          </p>
        </div>

        {project && (
          <figure className="mb-8">
            {project.video ? (
              <video controls playsInline preload="none" poster={project.image}
                aria-label={`${project.title} demo`} className="aspect-video w-full bg-secondary">
                <source src={project.video} type="video/mp4" />
              </video>
            ) : (
              <Image src={project.image} alt={`${project.title} interface`} width={960} height={540}
                className="aspect-video w-full object-contain bg-secondary" />
            )}
            <figcaption>
              <a className="hero-link w-fit text-primary underline underline-offset-4" href={project.href}>
                View source on GitHub
              </a>
            </figcaption>
          </figure>
        )}

        <div className="h-px bg-border mb-10" style={{ maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)", WebkitMaskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)" }} />

        {study.example && (
          <section className="mb-10 space-y-3 border-l-2 border-primary pl-5">
            <h2>{study.example.title}</h2>
            <p className="leading-relaxed">{study.example.change}</p>
            <p className="leading-relaxed">{study.example.decision}</p>
            <div className="flex flex-wrap gap-x-5 text-primary underline underline-offset-4">
              <a className="hero-link" href={study.example.pullRequest}>Read the diff</a>
              <a className="hero-link" href={study.example.record}>See the recorded review</a>
            </div>
          </section>
        )}

        {/* Problem */}
        <div className="mb-10">
          <h2 className="text-xl font-bold mb-4">The Problem</h2>
          <p className="text-muted-foreground leading-relaxed">
            {study.problem}
          </p>
        </div>

        {/* Tech Stack */}
        <div className="mb-10">
          <h2 className="text-xl font-bold mb-4">Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {study.techStack.map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="text-sm font-medium border-border h-7 px-3"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        {/* Key Features */}
        <div className="mb-10">
          <h2 className="text-xl font-bold mb-4">Key Features</h2>
          <ul className="space-y-3">
            {study.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3 text-muted-foreground leading-relaxed">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-foreground/40" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Challenges & Solutions */}
        <div className="mb-10">
          <h2 className="text-xl font-bold mb-6">Challenges &amp; Solutions</h2>
          <div className="space-y-6">
            {study.challenges.map((challenge, idx) => (
              <div
                key={idx}
                className="border border-border rounded-xl p-6"
              >
                <h3 className="font-semibold text-base mb-3">
                  {challenge.title}
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-muted-foreground font-medium text-xs uppercase tracking-wider">Problem</span>
                    <p className="text-muted-foreground mt-1 leading-relaxed">
                      {challenge.problem}
                    </p>
                  </div>
                  <div>
                    <span className="text-foreground/60 font-medium text-xs uppercase tracking-wider">Solution</span>
                    <p className="text-muted-foreground mt-1 leading-relaxed">
                      {challenge.solution}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Outcome */}
        <div className="border border-border rounded-xl p-6 bg-card/35">
          <h2 className="text-xl font-bold mb-4">Outcome</h2>
          <p className="text-muted-foreground leading-relaxed">
            {study.outcome}
          </p>
        </div>
      </div>
    </section>
  );
}
