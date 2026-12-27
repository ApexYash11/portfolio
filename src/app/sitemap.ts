import { MetadataRoute } from "next";
import { allPosts } from "content-collections";
import { getAllCaseStudySlugs } from "@/data/case-studies";
import { DATA } from "@/data/resume";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: DATA.url },
    { url: `${DATA.url}/blog` },
    { url: `${DATA.url}/open-source` },
    ...allPosts.map((post) => {
      const slug = post._meta.path.replace(/\.mdx$/, "");
      return {
        url: `${DATA.url}/blog/${slug}`,
        lastModified: new Date(post.updatedAt ?? post.publishedAt),
      };
    }),
    ...getAllCaseStudySlugs().map((slug) => ({
      url: `${DATA.url}/case-study/${slug}`,
    })),
  ];
}
