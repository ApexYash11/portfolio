import Link from "next/link";

export function DemoLinks({ caseStudyHref, sourceHref }: { caseStudyHref: string; sourceHref: string }) {
  return (
    <div className="demo-links">
      <Link href={caseStudyHref}>Read case study</Link>
      <a href={sourceHref} target="_blank" rel="noopener noreferrer">
        View source
      </a>
    </div>
  );
}
