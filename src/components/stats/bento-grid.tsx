import snapshot from "@/data/github-stats.json";
import DeferredContributionGraph from "./deferred-contribution-graph";

export default function BentoGrid() {
  const metrics = [
    { label: "Contributions in the past year", value: snapshot.contributions?.totalContributions },
    { label: "Public merged PRs I authored", value: snapshot.mergedPullRequestCount },
    { label: "Public repositories", value: snapshot.publicRepositoryCount },
  ];

  return (
    <div className="grid min-w-0 gap-5">
      <dl data-reveal className="grid grid-cols-1 gap-x-6 sm:grid-cols-3">
        {metrics.map(({ label, value }) => (
          <div key={label} className="flex items-baseline justify-between gap-4 border-t border-border py-3 sm:flex-col-reverse sm:items-start sm:gap-1">
            <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
            <dd className="font-display text-4xl leading-none text-foreground tabular-nums sm:text-5xl">
              {value == null ? <span className="font-sans text-sm">Unavailable</span> : value.toLocaleString("en-US")}
            </dd>
          </div>
        ))}
      </dl>
      <DeferredContributionGraph profileUrl={`https://github.com/${snapshot.username}`} />
    </div>
  );
}
