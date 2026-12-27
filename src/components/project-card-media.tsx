/* eslint-disable @next/next/no-img-element */
"use client";

import { posterWidths, projectImage } from "@/lib/project-media";
import { useState, useEffect, useRef } from "react";

export function ProjectVideo({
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

export function ProjectImage({ src, alt, aspectRatio = "16 / 9" }: { src: string; alt: string; aspectRatio?: string }) {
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
