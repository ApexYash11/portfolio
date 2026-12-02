import Link from "next/link";
import { ModeToggle } from "@/components/mode-toggle";
import { DATA } from "@/data/resume";

export default function Navbar() {
  return (
    <header id="top" className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <Link href="/" className="wordmark" aria-label={`${DATA.name} — Home`}>
          <i>{DATA.initials.toLowerCase()}.</i>
          <span className="paper-label">Portfolio</span>
        </Link>
        <div className="nav-links">
          <Link href="/#projects">Projects</Link>
          <Link href="/#work"><span className="sm:hidden">Work</span><span className="hidden sm:inline">Experience</span></Link>
          <Link href="/blog">Writing</Link>
          <a className="text-primary" href={`mailto:${DATA.contact.email}`}>Email ↗</a>
          <ModeToggle />
        </div>
      </nav>
    </header>
  );
}
