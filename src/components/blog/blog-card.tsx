import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface Props {
  title: string;
  summary: string;
  readTime: number;
  slug: string;
}

export function BlogCard({ title, summary, readTime, slug }: Props) {
  return (
    <Link
      href={`/blog/${slug}`}
      className="writing-entry"
    >
      <h3>{title}</h3>
      <span className="paper-label">{readTime} min read</span>
      <ArrowUpRight size={18} aria-hidden />
      <p className="writing-hook">{summary}</p>
    </Link>
  );
}
