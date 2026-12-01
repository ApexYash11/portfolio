/* eslint-disable @next/next/no-img-element */
"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import Markdown from "react-markdown";
import { useReducedMotion } from "motion/react";

function ProjectVideo({
  src,
  poster,
  alt,
  aspectRatio,
}: {
  src: string;
  poster?: string;
  alt: string;
  aspectRatio: string;
}) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const id = window.setTimeout(() => setShouldLoad(true), 0);
      return () => window.clearTimeout(id);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        } else {
          videoRef.current?.pause();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoad || reducedMotion || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        if (!video) return;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 },
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [shouldLoad, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden"
      style={{ aspectRatio }}
    >
      <video
        ref={videoRef}
        src={shouldLoad ? src : undefined}
        poster={poster}
        autoPlay={!reducedMotion}
        controls
        loop
        muted
        playsInline
        preload="none"
        aria-label={alt}
        className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] group-focus-within:scale-[1.03]"
      />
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
        className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] group-focus-within:scale-[1.03]"
        onError={() => setImageError(true)}
      />
    </div>
  );
}

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  image?: string;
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
  title,
  href,
  description,
  dates,
  tags,
  image,
  video,
  mediaAspectRatio,
  links,
  className,
}: Props) {
  const aspectRatio = mediaAspectRatio || "16 / 9";

  return (
    <article className={cn("project-entry", className)}>
      <div className="project-media">
        {video ? (
          <ProjectVideo src={video} poster={image} alt={title} aspectRatio={aspectRatio} />
        ) : (
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title}`}>
            <ProjectImage src={image || ""} alt={title} aspectRatio={aspectRatio} />
          </a>
        )}
      </div>
      <div className="project-story">
        {dates && <p className="paper-label">{dates}</p>}
        <h3><a href={href} target="_blank" rel="noopener noreferrer">{title}</a></h3>
        <div className="project-copy"><Markdown>{description}</Markdown></div>
        <ul className="project-tags" aria-label="Technologies">
          {tags.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
        <div className="project-actions">
          {links?.map(link => {
            const external = /^https?:/.test(link.href);
            return (
              <Link key={link.href} href={link.href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
                {link.icon}{link.type}
              </Link>
            );
          })}
        </div>
      </div>
    </article>
  );
}
