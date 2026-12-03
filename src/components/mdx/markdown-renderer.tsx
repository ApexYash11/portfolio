import ReactMarkdown from "react-markdown";
import { toString } from "hast-util-to-string";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { CodeBlock } from "@/components/mdx/code-block";

type MarkdownRendererProps = {
  markdown: string;
};

export function MarkdownRenderer({ markdown }: MarkdownRendererProps) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeSlug]}
      components={{
        table: ({ children }) => <div className="reader-table"><table>{children}</table></div>,
        pre: ({ node, children, ...props }) => {
          const code = node?.children.find(child => child.type === "element" && child.tagName === "code");
          const source = code?.type === "element" ? {
            text: toString(code),
            className: String(code.properties.className ?? ""),
          } : undefined;
          return <CodeBlock {...props} source={source}>{children}</CodeBlock>;
        },
      }}
    >
      {markdown}
    </ReactMarkdown>
  );
}
