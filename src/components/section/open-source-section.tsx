import { OpenSourceArchive } from "./open-source-archive";
import { formatMergedAt, getContributions, notes } from "@/lib/open-source-contributions";
import { GitMerge } from "lucide-react";

function readableTitle(title: string) {
  const withoutPrefix = title
    .replace(/^(?:fix|feat|docs|test|refactor|chore|perf|style)(?:\([^)]*\))?:\s*/i, "")
    .trim();

  if (!withoutPrefix) return title;
  return withoutPrefix.charAt(0).toLocaleUpperCase("en-US") + withoutPrefix.slice(1);
}

export default function OpenSourceSection() {
  const repositories = getContributions();
  const totalMerged = repositories.reduce(
    (sum, repository) => sum + repository.prs.length,
    0,
  );
  const latest = repositories.flatMap(repository =>
    repository.prs.map(pr => ({ repository, pr })),
  ).sort((a, b) => (b.pr.mergedAt ?? "").localeCompare(a.pr.mergedAt ?? "")).slice(0, 3);

  return (
    <div className="section-rail">
      <h2>Open source</h2>
      <div className="min-w-0 space-y-5">
        <p className="text-muted-foreground">
          Recent merged work from public repositories. The archive
          lists {totalMerged} of my pull requests across {repositories.length} selected projects.
        </p>
        <div>
          {latest.map(({ repository, pr }) => {
            const url = pr.url ?? `${repository.url}/pull/${pr.id}`;
            return (
              <article key={url} data-reveal className="border-t border-border py-4">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <a
                    href={repository.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold leading-tight hover:text-primary transition-colors break-words"
                  >
                    {repository.fullName}
                  </a>
                  <span className="inline-flex items-center gap-1 rounded-md border border-primary/30 bg-primary/10 px-1.5 py-0.5 text-[11px] font-medium text-primary tabular-nums">
                    <GitMerge className="size-3" aria-hidden />
                    Merged
                  </span>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    #{pr.id} {pr.mergedAt && <>· <time dateTime={pr.mergedAt}>{formatMergedAt(pr.mergedAt)}</time></>}
                  </span>
                </div>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block text-sm font-medium text-foreground/90 transition-colors hover:text-primary break-words"
                >
                  {readableTitle(pr.title)}
                </a>
                {notes[url] && <p className="mt-1.5 max-w-prose text-base leading-relaxed text-muted-foreground break-words">
                  {notes[url]}
                </p>}
              </article>
            );
          })}
        </div>

        <OpenSourceArchive />
      </div>
    </div>
  );
}
