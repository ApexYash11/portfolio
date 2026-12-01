import { GeistSans } from "geist/font/sans";
import Image from "next/image";
import Link from "next/link";
import { allPosts } from "content-collections";
import { ArrowDown, ArrowUpRight, Github, Radio } from "lucide-react";
import { DATA } from "@/data/resume";
import { FocusReplay } from "@/components/focus-replay";
import "./after-hours.css";

const focusPost = "/blog/terminal-focus-after-switching-tabs";
const pullRequest = "https://github.com/OrchestratorInc/agent-orchestrator/pull/6167";
const projects = [
  { name: "Jasper", caption: "A financial research agent that shows what it checked.", image: "/jasper.png", href: "/case-study/jasper", type: "CLI / PYPI" },
  { name: "Gatewise", caption: "A decision layer that separates judging a change from acting on it.", image: "/gatewise.jpg", href: "/case-study/gatewise", type: "AGENTS / AUDIT" },
];

export default function Home() {
  const notes = [...allPosts].filter(p => p._meta.path.replace(/\.mdx$/, "") !== "terminal-focus-after-switching-tabs")
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)).slice(0, 3);

  return (
    <main className={`after-hours ${GeistSans.className}`} id="top">
      <a className="ah-skip" href="#work">Skip to work</a>
      <header className="ah-top ah-wrap">
        <Link className="ah-mark" href="/" aria-label="Yash Maheshwari, home">YM<span>.</span></Link>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a><a href="#lab">Lab</a><a href="#writing">Notes</a>
        </nav>
        <a className="ah-resume" href="/resume.pdf">Résumé <ArrowUpRight size={15} aria-hidden="true" /></a>
      </header>
      <div className="ah-signal">
        <div className="ah-wrap ah-signal-inner">
          <span className="ah-on"><Radio size={14} aria-hidden="true" /> AFTER HOURS</span>
          <a href={pullRequest}><span>PATCH ON FILE</span> AO #6167</a>
          <a href="#lab"><span>ON THE BENCH</span> Agent tooling</a>
          <a href={DATA.contact.social.X.url}><span>ELSEWHERE</span> @YashMah11</a>
        </div>
      </div>
      <section className="ah-hero ah-wrap" aria-labelledby="name">
        <div className="ah-identity">
          <p className="ah-eyebrow"><span /> PERSONAL SITE / BUILT IN PUBLIC</p>
          <h1 id="name">Yash<span className="ah-period">.</span><small>Maheshwari</small></h1>
          <p className="ah-deck">I build agent tooling. Then I chase the bugs that show up outside the demo.</p>
          <div className="ah-actions">
            <a className="ah-primary" href="#work">See what I ship <ArrowDown size={16} aria-hidden="true" /></a>
            <a className="ah-secondary" href="#contact">Say hi <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <figure className="ah-portrait">
          <div className="ah-portrait-img"><Image src="/profile-desk.jpg" alt="Yash Maheshwari" fill sizes="(max-width: 700px) 40vw, 340px" priority /></div>
          <figcaption><span>YM / DESK VIEW</span><span aria-hidden="true">●</span></figcaption>
        </figure>
      </section>
      <section className="ah-work ah-wrap" id="work" aria-labelledby="work-title">
        <div className="ah-section-top"><p className="ah-eyebrow"><span /> PINNED / OPEN SOURCE</p><a href="/archive#open-source">More patches <ArrowUpRight size={14} aria-hidden="true" /></a></div>
        <div className="ah-feature">
          <div className="ah-feature-copy">
            <p className="ah-label">AGENT ORCHESTRATOR / #6167</p>
            <h2 id="work-title">The case of the missing cursor.</h2>
            <p>Switch tabs, come back, start typing. The terminal looked ready, but your keystrokes went nowhere. Here’s what it took to give the prompt focus again without stealing it from a dialog.</p>
            <Link href={focusPost}>Read the patch notes <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <FocusReplay />
        </div>
      </section>
      <section className="ah-wrap ah-section" id="lab" aria-labelledby="lab-title">
        <p className="ah-eyebrow"><span /> SIDE PROJECTS</p><h2 id="lab-title">On the workbench.</h2>
        <div className="ah-projects">{projects.map(project => <Link className="ah-project" href={project.href} key={project.name}>
          <div className="ah-project-media"><Image src={project.image} alt="" fill sizes="(max-width: 700px) 90vw, 550px" /></div>
          <div className="ah-project-copy"><p className="ah-label">{project.type}</p><h3>{project.name} <ArrowUpRight size={19} aria-hidden="true" /></h3><p>{project.caption}</p></div>
        </Link>)}</div>
      </section>
      <section className="ah-wrap ah-section" id="writing" aria-labelledby="notes-title">
        <div className="ah-section-top"><p className="ah-eyebrow"><span /> WRITING</p><Link href="/blog">All notes <ArrowUpRight size={14} aria-hidden="true" /></Link></div>
        <h2 id="notes-title">Notes from the desk.</h2>
        <div className="ah-notes">{notes.map(post => <Link key={post._meta.path} href={`/blog/${post._meta.path.replace(/\.mdx$/, "")}`}>
          <time dateTime={post.publishedAt}>{post.publishedAt}</time><span>{post.title}</span><ArrowUpRight size={17} aria-hidden="true" />
        </Link>)}</div>
      </section>
      <footer className="ah-wrap ah-footer" id="contact">
        <div><p className="ah-eyebrow"><span /> OPEN LINE</p><h2>Send a signal.</h2><a href={DATA.contact.social.email.url}>{DATA.contact.email}</a></div>
        <nav aria-label="More about Yash">
          <a href={DATA.contact.social.GitHub.url}><Github size={16} aria-hidden="true" /> GitHub</a>
          <a href={DATA.contact.social.X.url}>X</a><a href={DATA.contact.social.LinkedIn.url}>LinkedIn</a>
          <Link href="/archive#work">Experience</Link><a href="/resume.pdf">Résumé</a>
        </nav>
      </footer>
    </main>
  );
}
