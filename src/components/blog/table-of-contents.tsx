"use client";

import { useEffect, useRef, useState } from "react";
import type { TocItem } from "@/lib/article-markdown";

export function TableOfContents({ items }: { items: TocItem[] }) {
  const outline = useRef<HTMLOListElement>(null);
  const mobileMenu = useRef<HTMLDetailsElement>(null);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const article = document.querySelector(".reader-body");
    if (!article) return;
    const headings = items.flatMap(({ id }) => {
      const heading = document.getElementById(id);
      return heading ? [heading] : [];
    });
    let frame = 0;
    const update = () => {
      const activationLine = (parseFloat(getComputedStyle(headings[0]).scrollMarginTop) || 0) + 2;
      let current = "";
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top > activationLine) break;
        current = heading.id;
      }
      setActiveId(current);
    };
    if (!headings.length) return;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(article);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  useEffect(() => {
    const list = outline.current;
    const activeLink = list?.querySelector<HTMLAnchorElement>('[aria-current="location"]');
    if (!list || !activeLink || !list.clientHeight) return;

    // Follow the heading inside the outline without moving the article.
    const bounds = list.getBoundingClientRect();
    const link = activeLink.getBoundingClientRect();
    if (link.top < bounds.top) list.scrollTop += link.top - bounds.top;
    else if (link.bottom > bounds.bottom) list.scrollTop += link.bottom - bounds.bottom;
  }, [activeId]);

  const links = items.map(item => (
    <li key={item.id} data-level={item.level}>
      <a href={`#${item.id}`} aria-current={item.id === activeId ? "location" : undefined}>
        {item.text}
      </a>
    </li>
  ));

  return (
    <nav className="reader-nav" aria-label="Article contents">
      <div className="reader-desktop-menu">
        <p className="reader-nav-title">On this page</p>
        <ol ref={outline} className="reader-outline">{links}</ol>
      </div>
      <details ref={mobileMenu} className="reader-mobile-menu"
        onToggle={event => {
          const menu = event.currentTarget;
          if (!menu.open) return;
          const list = menu.querySelector("ol");
          const link = list?.querySelector('[aria-current="location"]');
          if (list && link) {
            list.scrollTop += link.getBoundingClientRect().top - list.getBoundingClientRect().top
              - (list.clientHeight - link.clientHeight) / 2;
          }
        }}
        onKeyDown={event => {
          if (event.key === "Escape" && event.currentTarget.open) {
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary")?.focus({ preventScroll: true });
          }
        }}
      >
        <summary>On this page</summary>
        <ol className="reader-outline" onClick={event => {
          if (event.target instanceof Element && event.target.closest("a") && mobileMenu.current) {
            mobileMenu.current.open = false;
          }
        }}>{links}</ol>
      </details>
    </nav>
  );
}
