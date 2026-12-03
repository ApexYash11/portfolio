"use client";

import { useState, useRef, useEffect, isValidElement, type ComponentProps } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "../ui/button";
import { codeToHtml } from "shiki/bundle/web";
import { cn } from "@/lib/utils";

type CodeBlockProps = ComponentProps<"pre"> & {
  source?: { text: string; className: string };
};

function extractLanguage(className?: string): string {
  if (!className) return "plaintext";
  const match = className.match(/language-([a-z0-9-]+)/i);
  return match ? match[1] : "plaintext";
}

function getCodeDetails(children: React.ReactNode) {
  const child = Array.isArray(children) ? children[0] : children;
  if (!isValidElement(child)) {
    return { text: "", language: "plaintext", className: "", title: null as string | null };
  }

  const propsObject = child.props as { className?: string; "data-title"?: string; children?: React.ReactNode };
  const className = propsObject.className || "";
  const title = propsObject["data-title"] ?? null;
  const rawChildren = propsObject.children;
  const text = Array.isArray(rawChildren) ? rawChildren.join("") : String(rawChildren ?? "");

  return {
    text,
    language: extractLanguage(className),
    className,
    title,
  };
}

type MermaidRenderer = {
  initialize(config: { startOnLoad: boolean; securityLevel: "strict" }): void;
  render(id: string, text: string): Promise<{ svg: string }>;
};

let mermaidLoader: Promise<MermaidRenderer> | undefined;

function ensureMermaid() {
  if (mermaidLoader) return mermaidLoader;
  mermaidLoader = new Promise<MermaidRenderer>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/mermaid@12.4.1/dist/mermaid.min.js";
    script.integrity = "sha384-z0cuOi4jvuyyFKlaE/uufTDT1IuX+FasUgwIYWcQpTQbzihEruzZs4waB7YMxREO";
    script.crossOrigin = "anonymous";
    script.onload = () => {
      const renderer = (window as Window & { mermaid?: MermaidRenderer }).mermaid;
      if (!renderer) return reject(new Error("Mermaid unavailable"));
      renderer.initialize({ startOnLoad: false, securityLevel: "strict" });
      resolve(renderer);
    };
    script.onerror = () => reject(new Error("Failed to load Mermaid"));
    document.head.appendChild(script);
  }).catch(error => {
    mermaidLoader = undefined;
    throw error;
  });
  return mermaidLoader;
}

export function CodeBlock({ children, source, ...props }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [diagramResult, setDiagramResult] = useState<{ code: string; src: string | null } | null>(null);
  const [renderState, setRenderState] = useState<{
    html: string;
    className: string;
    title: string | null;
  }>({ html: "", className: "", title: null });
  const { html, className: codeClassName, title: codeTitle } = renderState;
  const preRef = useRef<HTMLPreElement>(null);
  const codeDetails = source
    ? { ...source, language: extractLanguage(source.className), title: null }
    : getCodeDetails(children);
  const { text: codeText, language: lang, title: nextTitle, className: nextClassName } = codeDetails;
  const diagram = diagramResult?.code === codeText ? diagramResult : null;

  useEffect(() => {
    if (lang === "mermaid") {
      let active = true;
      void ensureMermaid()
        .then(mermaid => mermaid.render(`mermaid-${Math.random().toString(36).slice(2)}`, codeText))
        .then(({ svg }) => {
          if (!active) return;
          // Mermaid emits HTML-serialized labels. A standalone SVG image needs XML.
          const document = new DOMParser().parseFromString(svg, "text/html");
          const diagram = document.querySelector("svg");
          if (!diagram) throw new Error("Diagram SVG missing");
          const xml = new XMLSerializer().serializeToString(diagram);
          setDiagramResult({ code: codeText, src: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(xml)}` });
        })
        .catch(() => {
          if (active) setDiagramResult({ code: codeText, src: null });
        });

      return () => {
        active = false;
      };
    }

    void codeToHtml(codeText, {
      lang: lang as any,
      themes: {
        light: "github-light-high-contrast",
        dark: "github-dark-high-contrast",
      },
      defaultColor: false,
    })
      .then((html) => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, "text/html");
        setRenderState({
          html: doc.querySelector("code")?.innerHTML ?? "",
          className: nextClassName,
          title: nextTitle,
        });
      })
      .catch((error) => {
        console.error("Failed to highlight code:", error);
        setRenderState({ html: "", className: nextClassName, title: nextTitle });
      });
  }, [codeText, lang, nextTitle, nextClassName]);

  const handleCopy = async () => {
    const code = preRef.current?.textContent || "";
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy code:", error);
    }
  };

  return (
    <div className="group relative rounded-xl overflow-hidden border border-border">
      {codeDetails.language === "mermaid" ? (
        <div className="relative bg-background">
          {codeDetails.title && (
            <div className="p-3 text-xs font-medium border-b border-border rounded-t-xl bg-muted/50 text-foreground">
              {codeDetails.title}
            </div>
          )}
          {diagram?.src ? (
            <div className="p-4 overflow-x-auto">
              {/* eslint-disable-next-line @next/next/no-img-element -- Render the diagram as an isolated SVG image. */}
              <img src={diagram.src} alt={codeDetails.title ?? "Article diagram"} className="w-full h-auto" />
            </div>
          ) : diagram ? (
            <div className="p-4 text-sm text-muted-foreground">
              Diagram unavailable
            </div>
          ) : (
            <div className="p-4 text-sm text-muted-foreground">
              Loading diagram...
            </div>
          )}
        </div>
      ) : (
        <pre
          ref={preRef}
          {...props}
          className={cn("p-0! m-0! overflow-x-auto", props.className)}
        >
          {codeTitle && (
            <div className="p-3 text-xs font-medium border-b border-border rounded-t-xl bg-muted/50 text-foreground">
              {codeTitle}
            </div>
          )}

          <Button
            onClick={handleCopy}
            variant="outline"
            size="icon"
            className={cn(
              "absolute size-8 text-primary cursor-pointer right-3 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity rounded-md border border-border shadow-none",
              codeTitle ? "top-13" : "top-3",
              props.className
            )}
            aria-label="Copy code"
          >
            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
          </Button>
          {html && (
            <div className="p-3">
              <code
                className={`shiki ${codeClassName}`}
                dangerouslySetInnerHTML={{ __html: html }}
              />
            </div>
          )}

          {!html && <div className="p-4">{children}</div>}
        </pre>
      )}
    </div >
  );
}

