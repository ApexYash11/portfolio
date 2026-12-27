import "../reading.css";
import { formatDate } from "@/lib/utils";
import { allPosts } from "content-collections";
import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";

const title = "Writing on AI engineering";
const description = "Yash Maheshwari’s articles on AI agents, model evaluation, retrieval systems, inference engineering and the Model Context Protocol.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title,
    description,
    url: "/blog",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};



const posts = [...allPosts].sort((a, b) => {
  const dA = new Date(a.publishedAt);
  const dB = new Date(b.publishedAt);
  if (dA > dB) return -1;
  if (dA < dB) return 1;
  return 0;
});

export default async function BlogPage() {
  return (
    <main className="writing-index">
      <h1>Writing</h1>
      <ol>
        {posts.map(post => (
          <li key={post._meta.path}>
            <Link href={`/blog/${post._meta.path}`}>
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              <div><h2>{post.title}</h2><p>{post.summary}</p></div>
              <ChevronRight size={20} aria-hidden />
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
