import { GeistSans } from "geist/font/sans";
import Image from "next/image";
import Link from "next/link";
import { allPosts } from "content-collections";
import { ArrowDown, ArrowUpRight, Github } from "lucide-react";
import { DATA } from "@/data/resume";
import "./after-hours.css";

const focusPost = "/blog/terminal-focus-after-switching-tabs";
const pullRequest = "https://github.com/OrchestratorInc/agent-orchestrator/pull/6167";
const reporter = "https://github.com/OrchestratorInc/agent-orchestrator/issues/6140#issuecomment-5967126397";
const reviewer = "https://github.com/OrchestratorInc/agent-orchestrator/pull/6167#pullrequestreview-5400605036";
const jasperRelease = "https://pypi.org/project/jasper-finance/1.1.6/";

export default function Home() {
  const notes = [...allPosts].filter(p => p._meta.path.replace(/\.mdx$/, "") !== "terminal-focus-after-switching-tabs")
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)).slice(0, 3);

  return (
    <main className={`after-hours ${GeistSans.className}`} id="top">
      <a className="ah-skip" href="#work">Skip to work</a>
      <header className="ah-top ah-wrap">
        <Link className="ah-mark" href="/" aria-label="Yash Maheshwari, home">YM<span aria-hidden="true">.</span></Link>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a><a href="#about">About</a><a href="#writing">Writing</a><a href="#contact">Contact</a>
        </nav>
        <a className="ah-resume" href="/resume.pdf">Résumé <ArrowUpRight size={15} aria-hidden="true" /></a>
      </header>
      <section className="ah-hero ah-wrap" aria-labelledby="name">
        <div className="ah-identity">
          <p className="ah-meta">After Hours</p>
          <h1 id="name">Yash Maheshwari</h1>
          <p className="ah-deck">I build and debug AI developer tools.</p>
          <p className="ah-hero-context">I contribute to Agent Orchestrator and built Jasper, a Python CLI for financial research. This is where I document the bugs and tradeoffs behind the work.</p>
          <div className="ah-actions"><a className="ah-primary" href="#work">Explore the work <ArrowDown size={16} aria-hidden="true" /></a></div>
        </div>
        <figure className="ah-portrait">
          <div className="ah-portrait-img"><Image src="/profile-desk.jpg" alt="Yash at his desk" fill sizes="(max-width: 700px) 90vw, 540px" priority /></div>
          <figcaption>At my desk</figcaption>
        </figure>
      </section>

      <section className="ah-work ah-wrap" id="work" aria-labelledby="work-title">
        <div className="ah-section-top"><p className="ah-meta">Agent Orchestrator</p><a href={pullRequest}>Merged PR #6167 <ArrowUpRight size={15} aria-hidden="true" /></a></div>
        <h2 id="work-title">Getting the cursor back</h2>
        <p className="ah-intro">Switch out of a terminal tab, switch back, and start typing. The prompt is right there, but the keys go nowhere. My first patch still failed on the reporter’s Linux Mint setup. Fixing it meant figuring out who should own keyboard focus when a cached terminal comes back.</p>
        <div className="ah-evidence">
          <div className="ah-evidence-lead">
            <p className="ah-meta">The original report</p>
            <h3>The first fix still failed.</h3>
            <p>Alexander Makarov recorded an early build returning to the terminal without restoring focus. He clicked through the tabs in the clip to make the steps visible. His usual route was Ctrl+Tab.</p>
            <a className="ah-text-link" href={reporter}>Watch the reporter’s recording <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
          <ol className="ah-receipts">
            <li><h3>What I changed</h3><p>I tied focus restoration to the moment a cached terminal becomes active again. Dialogs and text inputs keep their focus. A pending request can also be cancelled before it runs.</p></li>
            <li><h3>What we verified</h3><p>The PR records a separate Ctrl+Tab check in Electron and 255 passing tests across the terminal suites. The original reporter did not confirm the final build on Linux Mint.</p><a className="ah-text-link" href={reviewer}>Read the maintainer review <ArrowUpRight size={15} aria-hidden="true" /></a></li>
          </ol>
        </div>
        <Link className="ah-text-link ah-story-link" href={focusPost}>Read the full case study <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </section>

      <section className="ah-wrap ah-section ah-jasper" id="lab" aria-labelledby="jasper-title">
        <div className="ah-project-media"><Image src="/jasper.png" alt="Jasper’s terminal interface" fill sizes="(max-width: 700px) 90vw, 740px" /></div>
        <div className="ah-project-copy">
          <p className="ah-meta">Jasper Finance</p>
          <h2 id="jasper-title">One CLI, two ways to show progress</h2>
          <p>A research run can take several steps. I wanted it to stay readable whether someone was watching a live panel or running it in plain PowerShell. Jasper v1.1.6 keeps the Rich Live display for capable terminals and prints progress line by line in plain PowerShell. Both show what stage the run is in.</p>
          <p>The same principle applies to the report: if data is missing, show the gap before presenting a conclusion.</p>
          <div className="ah-project-links"><Link className="ah-text-link" href="/case-study/jasper">Read the case study</Link><a className="ah-text-link" href={jasperRelease}>Published release <ArrowUpRight size={15} aria-hidden="true" /></a></div>
        </div>
      </section>

      <section className="ah-wrap ah-section ah-gatewise" aria-labelledby="gatewise-title">
        <div className="ah-project-copy">
          <p className="ah-meta">Gatewise</p>
          <h2 id="gatewise-title">A decision is not permission to act</h2>
          <p>Gatewise is an experiment in making model decisions reviewable. It records the answer, the version of the rubric that produced it, and the action it proposes. Applying that action is a separate step. If the model fails, the run records the failure rather than silently marking the change low risk.</p>
          <div className="ah-project-links"><Link className="ah-text-link" href="/case-study/gatewise">Read the case study</Link><a className="ah-text-link" href="https://github.com/ApexYash11/Gatewise">Source code <ArrowUpRight size={15} aria-hidden="true" /></a></div>
        </div>
        <div className="ah-project-media"><Image src="/gatewise.jpg" alt="Gatewise dashboard for reviewing recorded decisions" fill sizes="(max-width: 700px) 90vw, 660px" /></div>
      </section>

      <section className="ah-wrap ah-section ah-about" id="about" aria-labelledby="about-title">
        <h2 id="about-title">A little about me</h2>
        <div><p>I’m most interested in the parts of agent systems that are easy to miss in a demo. What happens when an app restores a session? What does the user see when a provider fails? How do you tell whether the input landed in the right place?</p>
        <p>I’ve worked on Azure integrations, retrieval, and agent workflows at WSP, and on asynchronous backend workflows with checkpointing and streaming at Orydle. I study computer science at Manipal University Jaipur.</p>
        <a className="ah-text-link" href="/archive#open-source">Browse more open source work <ArrowUpRight size={15} aria-hidden="true" /></a></div>
      </section>

      <section className="ah-wrap ah-section" id="writing" aria-labelledby="notes-title">
        <div className="ah-section-top"><h2 id="notes-title">Writing</h2><Link href="/blog">All posts <ArrowUpRight size={15} aria-hidden="true" /></Link></div>
        <div className="ah-notes">{notes.map(post => <Link key={post._meta.path} href={`/blog/${post._meta.path.replace(/\.mdx$/, "")}`}>
          <time dateTime={post.publishedAt}>{new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(post.publishedAt))}</time><span>{post.title}</span><ArrowUpRight size={17} aria-hidden="true" />
        </Link>)}</div>
      </section>

      <footer className="ah-wrap ah-footer" id="contact">
        <div><h2>Get in touch</h2><a href={DATA.contact.social.email.url}>{DATA.contact.email}</a></div>
        <nav aria-label="More about Yash">
          <a href={DATA.contact.social.GitHub.url}><Github size={16} aria-hidden="true" /> GitHub</a>
          <a href={DATA.contact.social.X.url}>X</a><a href={DATA.contact.social.LinkedIn.url}>LinkedIn</a>
          <a href="/resume.pdf">Résumé</a>
        </nav>
      </footer>
    </main>
  );
}
