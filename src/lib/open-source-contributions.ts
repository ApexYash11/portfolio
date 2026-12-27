import githubStats from "@/data/github-stats.json";
import contributionNotes from "@/data/contribution-notes.json";
import { openSourceRepositories } from "@/data/open-source-repositories";

export const notes: Record<string, string> = contributionNotes;

interface OpenSourcePr {
  id: number;
  title: string;
  mergedAt?: string;
  url?: string;
}

interface OpenSourceRepo {
  repo: string;
  fullName: string;
  url: string;
  stars: number;
  prs: OpenSourcePr[];
}

export function formatMergedAt(value?: string) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export function getContributions(): OpenSourceRepo[] {
  const fromGitHub = githubStats.openSource;
  // Fall back to the hand-maintained list when the snapshot has no data yet.
  return Array.isArray(fromGitHub) && fromGitHub.length > 0
    ? fromGitHub
    : openSourceRepositories
        .map(repo => ({
          repo: repo.repo,
          fullName: repo.fullName,
          url: repo.url,
          stars: 0,
          prs: repo.prs.filter(pr => pr.merged),
        }))
        .filter(repo => repo.prs.length > 0);
}

const logos = new Map(openSourceRepositories.map(repo => [repo.fullName, repo.logoUrl]));
logos.set("OrchestratorInc/agent-orchestrator", "/agentwrapper.svg");

export function contributionLogo(fullName: string) {
  return logos.get(fullName) ?? `https://github.com/${fullName.split("/")[0]}.png?size=80`;
}
