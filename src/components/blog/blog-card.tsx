import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

interface Props {
  title: string;
  summary: string;
  readTime: number;
  slug: string;
  className?: string;
}

export function BlogCard({ title, summary, readTime, slug, className }: Props) {
  return (
    <Link
      href={`/blog/${slug}`}
      className={cn(
        "writing-entry group",
        className
      )}
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <h3 className="font-display text-3xl leading-tight group-hover:text-primary transition-colors">
          {title}
        </h3>
        <ArrowUpRight className="h-4 w-4 text-muted-foreground shrink-0 mt-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
      </div>
      <p className="max-w-prose text-base leading-relaxed text-muted-foreground">
        {summary}
      </p>
      <p className="paper-label mt-3">
        {readTime} min read
      </p>
    </Link>
  );
}
