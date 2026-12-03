"use client";

import { useEffect, useRef, useState } from "react";
import { ListTree } from "lucide-react";
import type { TocItem } from "@/lib/article-markdown";

export function TableOfContents({ items }: { items: TocItem[] }) {
  const nav = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState("");
  const [fits, setFits] = useState(true);

  useEffect(() => {
    const rail = nav.current;
    const article = document.querySelector(".reader-body");
    if (!rail || !article) return;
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
      setFits(rail.offsetHeight + 48 < window.innerHeight);
    };
    if (!headings.length) return;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(rail);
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

  const groups: TocItem[][] = [];
  for (const item of items) {
    if (!groups.length || item.level === 2) groups.push([]);
    groups[groups.length - 1].push(item);
  }
  const current = groups.find(group => group.some(item => item.id === activeId)) ?? groups[0];
  if (!current) return null;
  const visibleLinks = activeId ? current : groups.slice(0, 4).map(group => group[0]);

  return (
    <nav ref={nav} className="reader-nav" data-fits={fits} aria-label="Article contents">
      <label htmlFor="article-heading"><ListTree size={16} aria-hidden /> On this page</label>
      <select id="article-heading" value={activeId} onChange={event => {
        const id = event.target.value;
        const heading = document.getElementById(id);
        if (!heading) return;
        heading.tabIndex = -1;
        window.location.hash = encodeURIComponent(id);
        heading.scrollIntoView({ block: "start" });
        heading.focus({ preventScroll: true });
      }}>
        <option value="" disabled>Jump to a heading</option>
        {groups.map(group => (
          <optgroup key={group[0].id} label={group[0].text}>
            {group.map(item => <option key={item.id} value={item.id}>{item.text}</option>)}
          </optgroup>
        ))}
      </select>
      <ol className="reader-outline">
        {visibleLinks.map(item => <li key={item.id} data-level={item.level}>
          <a href={`#${item.id}`} aria-current={item.id === activeId ? "location" : undefined}>{item.text}</a>
        </li>)}
      </ol>
      <noscript><details><summary>All headings</summary>
        <ol>{items.map(item => <li key={item.id}><a href={`#${item.id}`}>{item.text}</a></li>)}</ol>
      </details></noscript>
    </nav>
  );
}
