/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { DATA } from "@/data/resume";

function LogoImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return (
      <div className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-muted flex-none" />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none"
      onError={() => setImageError(true)}
    />
  );
}

export default function WorkSection() {
  const roles = DATA.work.filter(work =>
    work.title !== "Open Source Contributor" ||
    ("showInExperience" in work && work.showInExperience)
  );
  return (
    <div className="experience-list">
      {roles.map(work => {
        const points = work.description
          .split("•")
          .map((point) => point.trim())
          .filter(Boolean);

        const isHeading = (point: string) =>
          /\(#\d+(?:,\s*#\d+)*\)$/.test(point);
        const featuredContribution =
          ("featuredContribution" in work && work.featuredContribution) || points[0];
        const additionalPoints = points.filter(
          (point) => !featuredContribution || !point.startsWith(featuredContribution),
        );
        const itemValue = `${work.company}-${work.title}`;
        return (
          <details key={itemValue} className="work-role" data-reveal
          >
            <summary>
              <LogoImage src={work.logoUrl} alt="" />
              <span className="work-role-name">
                <strong>{work.company}</strong>
                <span>{work.title}</span>
                {featuredContribution && (
                  <span className="work-primary">{featuredContribution}</span>
                )}
              </span>
              <span className="work-dates">{work.start} – {work.end ?? "Present"}</span>
              <ChevronDown className="work-chevron" size={17} aria-hidden />
            </summary>
            <div className="work-notes">
              {work.href && work.href !== "#" && (
                <a href={work.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-medium hover:underline mb-2">
                  <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7h10v10"/><path d="M7 17 21 3"/></svg>
                  View on GitHub
                </a>
              )}
              {additionalPoints.length > 0 && (
                <ul className="list-disc pl-4 space-y-1 marker:text-muted-foreground">
                {additionalPoints.map((point, index) =>
                  isHeading(point) ? (
                    <li
                      key={`${work.company}-${index}`}
                      className="leading-relaxed list-none -ml-4 pt-3 first:pt-0 font-semibold text-foreground"
                    >
                      {point}
                    </li>
                  ) : (
                    <li key={`${work.company}-${index}`} className="leading-relaxed">
                      {point}
                    </li>
                  )
                )}
                </ul>
              )}
            </div>
          </details>
        );
      })}
    </div>
  );
}
