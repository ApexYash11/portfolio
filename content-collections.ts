import { defineCollection, defineConfig } from "@content-collections/core";
import { compileMDX } from "@content-collections/mdx";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { z } from "zod";
import { remarkCodeMeta } from "./src/lib/remark-code-meta";
import { extractToc } from "./src/lib/article-markdown";

const posts = defineCollection({
    name: "posts",
    directory: "content",
    include: "**/*.{md,mdx}",
    schema: z.object({
        title: z.string(),
        seoTitle: z.string().optional(),
        publishedAt: z.string(),
        updatedAt: z.string().optional(),
        author: z.string().optional(),
        summary: z.string(),
        seoDescription: z.string().optional(),
        image: z.string().optional(),
        content: z.string(),
    }),
    transform: async (document, context) => {
        const mdx = document._meta.extension === "mdx"
            ? await compileMDX(context, document, { remarkPlugins: [remarkGfm, remarkCodeMeta], rehypePlugins: [rehypeSlug] })
            : null;
        const wordCount = document.content.trim().split(/\s+/).length;
        const readTime = Math.max(1, Math.ceil(wordCount / 200));
        return {
            ...document,
            tocItems: extractToc(document.content),
            readTime,
            mdx,
        };
    },
});

export default defineConfig({
    collections: [posts],
});

