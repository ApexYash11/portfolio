import { ArrowUpRight } from "lucide-react";
import BentoGrid from "@/components/stats/bento-grid";
import snapshot from "@/data/github-stats.json";

export default function StatsSection() {
  return (
    <section id="stats" aria-labelledby="stats-title" className="flex min-w-0 flex-col gap-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 id="stats-title">GitHub stats</h2>
        <a href={`https://github.com/${snapshot.username}`} className="hero-link text-primary" target="_blank" rel="noopener noreferrer">
          @{snapshot.username}<ArrowUpRight size={16} aria-hidden />
        </a>
      </div>
      <BentoGrid />
    </section>
  );
}
