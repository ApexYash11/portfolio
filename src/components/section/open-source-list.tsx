/* eslint-disable @next/next/no-img-element */
import { contributionLogo, formatMergedAt, getContributions, notes } from "@/lib/open-source-contributions";
import { GitMerge, Star } from "lucide-react";

export function OpenSourceList() {
  const repositories = getContributions();

  return (
    <>
      {repositories.map((repo) => {
        const logo = contributionLogo(repo.fullName);
        return (
          <div key={repo.fullName} className="border-t border-border py-4">
            <div className="flex items-center gap-x-3">
              <img
                src={logo}
                alt={repo.repo}
                loading="lazy"
                className="size-9 p-1 border rounded-lg ring-1 ring-border object-contain bg-background/60"
              />
              <div className="flex-1 min-w-0">
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold leading-tight hover:text-primary transition-colors break-words block w-fit max-w-full"
                >
                  {repo.fullName}
                </a>
                <p className="text-xs text-muted-foreground">Open Source</p>
              </div>
              <div className="hidden sm:flex items-center gap-3 text-xs text-muted-foreground flex-none">
                {repo.stars > 0 && (
                  <span className="flex items-center gap-1 tabular-nums">
                    <Star className="size-3.5" aria-hidden />
                    {repo.stars >= 1000
                      ? `${(repo.stars / 1000).toFixed(1)}k`
                      : repo.stars}
                  </span>
                )}
                <span className="flex items-center gap-1.5 tabular-nums">
                  <GitMerge className="size-3.5 text-primary" aria-hidden />
                  {repo.prs.length} merged
                </span>
              </div>
            </div>
            <ul className="mt-3 space-y-2">
              {repo.prs.map((pr) => {
                const url = pr.url ?? `${repo.url}/pull/${pr.id}`;
                return (
                  <li key={pr.id} className="flex flex-wrap items-start gap-2 text-sm min-w-0">
                    <GitMerge className="size-3.5 flex-none text-primary mt-1" aria-hidden />
                    <span className="inline-flex items-center gap-1 rounded-md border border-primary/30 bg-primary/10 px-1.5 py-0.5 text-[11px] font-medium text-primary tabular-nums flex-none">
                      Merged
                    </span>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground transition-colors break-words min-w-0 hover:underline underline-offset-4"
                    >
                      {pr.title}
                    </a>
                    <span className="ml-auto text-xs text-muted-foreground tabular-nums flex-none">
                      {formatMergedAt(pr.mergedAt) ?? `#${pr.id}`}
                    </span>
                    {notes[url] && <p className="w-full max-w-prose text-sm leading-relaxed text-muted-foreground">{notes[url]}</p>}
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </>
  );
}
