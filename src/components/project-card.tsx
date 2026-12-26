/* eslint-disable @next/next/no-img-element */
"use client";

import { cn } from "@/lib/utils";
import { posterWidths, projectImage } from "@/lib/project-media";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import Markdown from "react-markdown";
import { ArrowRight } from "lucide-react";

function ProjectVideo({
  src,
  poster,
  homepagePoster,
  alt,
  aspectRatio,
}: {
  src: string;
  poster?: string;
  homepagePoster?: string;
  alt: string;
  aspectRatio: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !homepagePoster) return;

    function updatePoster() {
      if (!video || !homepagePoster || !video.clientWidth) return;
      const displayWidth = video.clientWidth * window.devicePixelRatio;
      const width = posterWidths.find(width => width >= displayWidth) ?? posterWidths[posterWidths.length - 1];
      const nextPoster = projectImage(homepagePoster, width);
      if (video.getAttribute("poster") !== nextPoster) video.poster = nextPoster;
    }

    if (typeof IntersectionObserver === "undefined") {
      video.poster = projectImage(homepagePoster, 640);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      updatePoster();
      window.addEventListener("resize", updatePoster);
    }, { rootMargin: "240px" });
    observer.observe(video);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updatePoster);
    };
  }, [homepagePoster]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || typeof IntersectionObserver === "undefined") return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let resumeOnEntry = true;
    const onPreferenceChange = () => { if (preference.matches) video.pause(); };
    preference.addEventListener("change", onPreferenceChange);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const nextVisible = entry.isIntersecting && entry.intersectionRatio >= 0.1;
          if (visible === nextVisible) continue;
          visible = nextVisible;
          if (visible) {
            if (resumeOnEntry && !preference.matches) video.play().catch(() => {});
          } else {
            // Resume only a clip that was playing when it left the viewport.
            resumeOnEntry = !video.paused;
            video.pause();
          }
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(video);
    return () => {
      preference.removeEventListener("change", onPreferenceChange);
      observer.disconnect();
    };
  }, []);

  const videoProps = {
    src,
    controls: true,
    loop: true,
    muted: true,
    playsInline: true,
    preload: "none",
    "aria-label": alt,
    className: "absolute inset-0 h-full w-full object-contain",
  };

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ aspectRatio }}
    >
      <video {...videoProps} ref={videoRef} poster={homepagePoster ? undefined : poster} />
      {homepagePoster && (
        <noscript>
          <style>{".project-media video:has(+ noscript) { display: none; }"}</style>
          <video {...videoProps} poster={projectImage(homepagePoster, 640)} />
        </noscript>
      )}
    </div>
  );
}

function ProjectImage({ src, alt, aspectRatio = "16 / 9" }: { src: string; alt: string; aspectRatio?: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return (
      <div
        className="relative flex w-full items-center justify-center overflow-hidden bg-linear-to-br from-primary/15 via-card to-primary/5 px-6 text-center"
        style={{ aspectRatio }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-40 [background:radial-gradient(24rem_12rem_at_70%_20%,color-mix(in_oklab,var(--primary)_25%,transparent),transparent_70%)]"
          aria-hidden
        />
        <div className="relative space-y-1.5">
          <div className="text-3xl font-bold tracking-tighter text-primary/70">
            {alt.charAt(0)}
          </div>
          <div className="text-sm font-semibold tracking-wide text-foreground/90">
            {alt}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full overflow-hidden" style={{ aspectRatio }}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-contain"
        onError={() => setImageError(true)}
      />
    </div>
  );
}

interface Props {
  featured?: boolean;
  title: string;
  href?: string;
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
