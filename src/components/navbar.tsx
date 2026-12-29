"use client";

import { useState } from "react";
import Link from "next/link";
import { ModeToggle } from "@/components/mode-toggle";
import { buttonVariants } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { MoonIcon, SunIcon } from "@radix-ui/react-icons";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header id="top" className="site-header">
      <nav className="site-nav" aria-label="Main navigation" data-menu-open={menuOpen}>
        <Link href="/" prefetch={false} className="wordmark" aria-label={`${DATA.name} — Home`}>
          Yash
        </Link>
        <button
          className="nav-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="site-nav-links"
          onClick={() => setMenuOpen(open => !open)}
        >
          {menuOpen ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
        <div id="site-nav-links" className="nav-links">
          <Link href="/#projects" prefetch={false} onClick={() => setMenuOpen(false)}>Projects</Link>
          <Link href="/#work" prefetch={false} onClick={() => setMenuOpen(false)}><span className="sm:hidden">Work</span><span className="hidden sm:inline">Experience</span></Link>
          <Link href="/blog" prefetch={false} onClick={() => setMenuOpen(false)}>Writing</Link>
          <a className="text-primary" href={`mailto:${DATA.contact.email}`}>Email ↗</a>
          <ModeToggle className={cn(buttonVariants({ variant: "link", size: "icon" }))}>
            <SunIcon className="hidden dark:block" />
            <MoonIcon className="dark:hidden" />
          </ModeToggle>
        </div>
      </nav>
    </header>
  );
}
