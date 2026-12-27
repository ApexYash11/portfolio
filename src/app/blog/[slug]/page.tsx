import "../../reading.css";
import { allPosts } from "content-collections";
import { formatDate } from "@/lib/utils";
import { DATA } from "@/data/resume";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXContent } from "@content-collections/mdx/react";
import { mdxComponents } from "@/mdx-components";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MarkdownRenderer } from "@/components/mdx/markdown-renderer";
import { TableOfContents } from "@/components/blog/table-of-contents";
import PortfolioMotion from "@/components/motion/portfolio-motion";

function getSortedPosts() {
  return [...allPosts].sort((a, b) => {
    if (new Date(a.publishedAt) > new Date(b.publishedAt)) {
      return -1;
    }
    return 1;
  });
}

export async function generateStaticParams() {
  return allPosts.map((post) => ({
    slug: post._meta.path.replace(/\.mdx$/, ""),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}): Promise<Metadata | undefined> {
  const { slug } = await params;
  const post = allPosts.find((p) => p._meta.path.replace(/\.mdx$/, "") === slug);

  if (!post) {
    return undefined;
  }

  const {
    title,
    publishedAt: publishedTime,
    image,
  } = post;
  const seoTitle = post.seoTitle ?? title;
  const description = post.seoDescription ?? post.summary;

  return {
    title: { absolute: seoTitle },
    description,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: seoTitle,
      description,
      type: "article",
      publishedTime,
      modifiedTime: post.updatedAt,
      authors: [DATA.url],
      url: `${DATA.url}/blog/${slug}`,
      ...(image && {
        images: [
          {
            url: `${DATA.url}${image}`,
          },
        ],
      }),
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description,
      ...(image && {
        images: [`${DATA.url}${image}`],
      }),
    },
  };
}

export default async function Blog({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) {
  const { slug } = await params;
  const sortedPosts = getSortedPosts();
  const currentIndex = sortedPosts.findIndex(
    (p) => p._meta.path.replace(/\.mdx$/, "") === slug
  );
  const post = sortedPosts[currentIndex];

  if (!post) {
    notFound();
  }

  const previousPost = currentIndex > 0 ? sortedPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < sortedPosts.length - 1 ? sortedPosts[currentIndex + 1] : null;
  const { tocItems, mdx } = post;

  const getSlug = (post: (typeof sortedPosts)[0]) =>
    post._meta.path.replace(/\.mdx$/, "");

  const jsonLdContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    description: post.summary,
    image: post.image
      ? `${DATA.url}${post.image}`
      : `${DATA.url}/blog/${slug}/opengraph-image`,
    url: `${DATA.url}/blog/${slug}`,
    mainEntityOfPage: `${DATA.url}/blog/${slug}`,
    author: {
      "@type": "Person",
      "@id": `${DATA.url}/#yash`,
      name: DATA.name,
      url: DATA.url,
    },
  }).replace(/</g, "\\u003c");

  return (
    <main className="reader">
      <PortfolioMotion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdContent }} />
      <header className="reader-header">
        <Link className="reader-back" href="/blog"><ArrowLeft size={16} aria-hidden /> Writing</Link>
        <h1>{post.title}</h1>
        <p className="reader-meta">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          <span aria-hidden>·</span>{post.readTime} min read
        </p>
      </header>
      <div className="reader-layout">
        {tocItems.length > 0 && <TableOfContents items={tocItems} />}
        <article className="reader-body prose">
          {mdx === null ? <MarkdownRenderer markdown={post.content} /> : <MDXContent code={mdx} components={mdxComponents} />}
        </article>
      </div>
      <nav className="reader-pagination" aria-label="More articles">
        {[{ post: previousPost, label: "Newer article" }, { post: nextPost, label: "Older article" }].map(({ post: related, label }) =>
          related && <Link key={related._meta.path} href={`/blog/${getSlug(related)}`}>
            <span>{label}</span>{related.title}
          </Link>
        )}
      </nav>
    </main>
  );
}
