import { ArrowUpRight } from "lucide-react";
import BentoGrid from "@/components/stats/bento-grid";
import snapshot from "@/data/github-stats.json";

export default function StatsSection() {
  const snapshotDate = new Date(snapshot.generatedAt);
  const snapshotDateLabel = snapshotDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <section id="stats" aria-labelledby="stats-title" className="background-subsection flex min-w-0 flex-col gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h3 id="stats-title">GitHub activity</h3>
        <a href={`https://github.com/${snapshot.username}`} className="hero-link text-primary" target="_blank" rel="noopener noreferrer">
          @{snapshot.username}<ArrowUpRight size={16} aria-hidden />
        </a>
      </div>
      <p className="stats-freshness">
        Snapshot updated <time dateTime={snapshot.generatedAt}>{snapshotDateLabel}</time>.
        The merged PR total covers all public repositories, including my own.
        The open-source archive above is limited to selected external projects.
      </p>
      <BentoGrid />
    </section>
  );
}
