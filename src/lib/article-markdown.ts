import { toString } from "hast-util-to-string";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { visit } from "unist-util-visit";

export type TocItem = {
  level: number;
  text: string;
  id: string;
};

const processor = unified().use(remarkParse).use(remarkGfm).use(remarkRehype).use(rehypeSlug);

export function extractToc(markdown: string): TocItem[] {
  const tree = processor.runSync(processor.parse(markdown));
  const items: TocItem[] = [];
  visit(tree, "element", (heading) => {
    if (!/^h[2-4]$/.test(heading.tagName)) return;
    const text = toString(heading).trim();
    if (text && text.toLowerCase() !== "table of contents" && typeof heading.properties.id === "string") {
      items.push({ level: Number(heading.tagName.slice(1)), text, id: heading.properties.id });
    }
  });
  return items;
}
