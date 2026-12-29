import Link from "next/link";
import { ModeToggle } from "@/components/mode-toggle";
import { buttonVariants } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { MoonIcon, SunIcon } from "@radix-ui/react-icons";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  return (
    <header id="top" className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <Link href="/" prefetch={false} className="wordmark" aria-label={`${DATA.name} — Home`}>
          Yash
        </Link>
        <NavigationLinks className="desktop-nav-links" />
        <details className="mobile-nav">
          <summary className="nav-menu-toggle" aria-label="Toggle navigation menu" aria-controls="mobile-site-nav-links">
            <span className="sr-only">Navigation menu</span>
            <Menu className="nav-menu-open" aria-hidden />
            <X className="nav-menu-close" aria-hidden />
          </summary>
          <NavigationLinks id="mobile-site-nav-links" />
        </details>
      </nav>
    </header>
  );
}

function NavigationLinks({ id, className }: { id?: string; className?: string }) {
  return (
    <div id={id} className={cn("nav-links", className)}>
      <Link href="/#projects" prefetch={false}>Projects</Link>
      <Link href="/#work" prefetch={false}><span className="sm:hidden">Work</span><span className="hidden sm:inline">Experience</span></Link>
      <Link href="/blog" prefetch={false}>Writing</Link>
      <a className="text-primary" href={`mailto:${DATA.contact.email}`}>Email ↗</a>
      <ModeToggle className={cn(buttonVariants({ variant: "link", size: "icon" }))}>
        <SunIcon className="hidden dark:block" />
        <MoonIcon className="dark:hidden" />
      </ModeToggle>
    </div>
  );
}
