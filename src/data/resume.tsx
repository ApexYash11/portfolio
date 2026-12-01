import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Java } from "@/components/ui/svgs/java";
import { SiDocker, SiFastapi, SiGit, SiGithubactions, SiInstagram, SiLangchain, SiLanggraph, SiModelcontextprotocol, SiNumpy, SiPandas, SiPytest, SiScikitlearn, SiSupabase } from "react-icons/si";
import { FaProjectDiagram } from "react-icons/fa";
import { FaBookmark, FaChartBar, FaChartLine, FaLanguage, FaListCheck, FaListOl, FaMagnifyingGlass, FaNetworkWired, FaPlug } from "react-icons/fa6";

export const DATA = {
  name: "Yash Maheshwari",
  initials: "YM",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://yashmaheshwari.is-a.dev",
  location: "INDIA / Open to Remote",
  locationLink: "https://www.google.com/maps/place/India",
  description:
    "AI/ML Engineer building agentic AI systems, backend infrastructure, and production-ready RAG workflows.",
  summary: [
    "I’m Yash, an AI and backend engineer from Surat. I’m finishing my computer science degree at Manipal University Jaipur, where I specialize in data science. At WSP in Bengaluru, I work with engineers to automate recurring tasks. I build the APIs and data pipelines that let a language model use tools across several steps.",
    "I got into programming for the fun of figuring out how things work. These days, the bugs I enjoy tracing are often in the handoff between a model and the software around it. In Orchestrator Inc’s open-source coding agent manager, for example, a terminal pane could stay open after its agent had exited. I fixed the check that determines whether the agent is still running.",
    "At Orydle, I built backend services that indexed each branch of a GitHub repository separately. That let a coding assistant search the version of the code its user was actually editing. At devx AI labs, I used sales and inventory data to forecast low, median, and high demand so planners could compare reorder quantities before committing to a purchase.",
    "That interest in evidence carries into my own projects. ClaimWise retrieves passages from insurance policies so people can check the wording behind an answer. In Jasper Finance, I used LangGraph to let a research run pause for human input and keep a record of the tools it called. In Gatewise, I tested how well a model could review pull requests by comparing its decisions with labeled examples. I tracked which risks it missed, how long each review took, and what it cost to run.",
  ].join("\n\n"),
  avatarUrl: "/profile-desk.jpg",
  openSource: [
    {
      repo: "agent-orchestrator",
      fullName: "Untrivial-ai/agent-orchestrator",
      url: "https://github.com/Untrivial-ai/agent-orchestrator",
      logoUrl: "/agentwrapper.svg",
      prs: [
        { id: 4277, title: "fix(cli): carry reviewers through project set-config", merged: true },
        { id: 4240, title: "feat(terminal): show copied toast after selection auto-copy", merged: true },
        { id: 4157, title: "fix(claude-code): confirm native session id on --resume relaunch", merged: true },
        { id: 3998, title: "fix: classify unclassified spawn internal failures", merged: true },
        { id: 3958, title: "fix(frontend): navigate after settings orchestrator replacement", merged: true },
        { id: 3818, title: "fix: reconcile review runs after provider submit", merged: false },
        { id: 3579, title: "fix(browser): prevent wrong tab content after switching", merged: true },
        { id: 3302, title: "test(config): use portable override paths", merged: true },
        { id: 3084, title: "fix: isolate session kill state across worker switches", merged: true },
        { id: 3068, title: "fix(opencode): honor configured model on launch and restore", merged: false },
        { id: 2839, title: "feat: surface assembled prompt byte metrics during spawn", merged: true },
        { id: 2831, title: "fix: tmux isalive agent exited detection", merged: true },
        { id: 2767, title: "fix(review): preflight reviewer binary before creating review runs", merged: true },
      ],
    },
    {
      repo: "cognee",
      fullName: "topoteretes/cognee",
      url: "https://github.com/topoteretes/cognee",
      logoUrl: "/cognee.png",
      prs: [
        { id: 4290, title: "fix(skills): make ingest idempotent by name and add delete endpoint", merged: true },
      ],
    },
    {
      repo: "traceroot",
      fullName: "traceroot-ai/traceroot",
      url: "https://github.com/traceroot-ai/traceroot",
      logoUrl: "/traceroot-ai.png",
      prs: [
        { id: 1152, title: "ship a version badge feature", merged: true },
      ],
    },
    {
      repo: "opensre",
      fullName: "Tracer-Cloud/opensre",
      url: "https://github.com/Tracer-Cloud/opensre",
      logoUrl: "/tracercloud.png",
      prs: [
        { id: 2761, title: "add types-PyYAML stubs to dev dependencies", merged: true },
      ],
    },
  ],
  skillGroups: [
    {
      title: "Languages",
      skills: [
        { name: "Python", icon: Python, color: "#3776AB" },
        { name: "Java", icon: Java, color: "#F89820" },
        { name: "SQL", icon: Postgresql, color: "#336791" },
        { name: "TypeScript", icon: Typescript, color: "#3178C6" },
        { name: "Go", icon: Golang, color: "#00ADD8" },
      ],
    },
    {
      title: "AI agents & retrieval",
      skills: [
        { name: "LangGraph", icon: SiLanggraph, color: "#1C3C5A" },
        { name: "LangChain", icon: SiLangchain, color: "#1C3C5A" },
        { name: "Tool calling", icon: FaPlug, color: "#336791" },
        { name: "RAG", icon: FaProjectDiagram, color: "#A94C38" },
        { name: "Semantic search", icon: FaMagnifyingGlass, color: "#3178C6" },
        { name: "Retrieval reranking", icon: FaListOl, color: "#3178C6" },
        { name: "Workflow checkpointing", icon: FaBookmark, color: "#1C3C5A" },
        { name: "MCP", icon: SiModelcontextprotocol, color: "#595E70" },
      ],
    },
    {
      title: "Machine learning & data",
      skills: [
        { name: "Scikit-learn", icon: SiScikitlearn, color: "#F7931E" },
        { name: "Pandas", icon: SiPandas, color: "#150458" },
        { name: "NumPy", icon: SiNumpy, color: "#4D77CF" },
        { name: "Time series forecasting", icon: FaChartLine, color: "#3776AB" },
        { name: "Matplotlib", icon: FaChartLine, color: "#11557C" },
        { name: "Power BI", icon: FaChartBar, color: "#F2C811" },
        { name: "NLP", icon: FaLanguage, color: "#5EEAD4" },
      ],
    },
    {
      title: "Web, APIs & databases",
      skills: [
        { name: "FastAPI", icon: SiFastapi, color: "#009688" },
        { name: "Async Python", icon: Python, color: "#3776AB" },
        { name: "WebSockets", icon: FaNetworkWired, color: "#336791" },
        { name: "PostgreSQL", icon: Postgresql, color: "#336791" },
        { name: "Next.js", icon: NextjsIconDark, color: "#000000" },
        { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
      ],
    },
    {
      title: "Testing & delivery",
      caseStudy: { label: "Used in Gatewise", href: "/case-study/gatewise" },
      skills: [
        { name: "LLM evaluation", icon: FaListCheck, color: "#3776AB" },
        { name: "pytest", icon: SiPytest, color: "#3776AB" },
        { name: "GitHub Actions", icon: SiGithubactions, color: "#2088FF" },
        { name: "Docker", icon: SiDocker, color: "#2496ED" },
        { name: "Git", icon: SiGit, color: "#F05032" },
      ],
    },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "yashmaheshwari8983@gmail.com",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/ApexYash11",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/yash-maheshwari-3b891a307",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/YashMah11",
        icon: Icons.x,
        navbar: true,
      },
      Instagram: {
        name: "Instagram",
        url: "https://instagram.com/yash_maheshwari_11",
        icon: SiInstagram,
        navbar: true,
      },
      email: {
        name: "Email",
        url: "mailto:yashmaheshwari8983@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },
  work: [
    {
      company: "Orchestrator Inc",
      href: "https://github.com/OrchestratorInc/agent-orchestrator/pulls?q=is%3Apr+is%3Amerged+author%3AApexYash11",
      badges: [],
      location: "Remote",
      title: "Open Source Contributor",
      showInExperience: true,
      logoUrl: "/agentwrapper.svg",
      start: "2026",
      end: "Present",
      description:
        "Fixed session controls that could affect the wrong coding agent after a tab switch. Also corrected the tmux liveness check so an exited agent can be detected even when its pane stays open. • Fixed instruction loading for Cursor and Copilot and surfaced OpenCode tool executions as distinct events in the activity stream. • Improved recovery across restarts so a chat can reconnect when an agent is waiting for an answer. • Added reviewer preflight checks for missing binaries and unavailable read-only sandboxes. Recorded prompt byte counts at spawn so developers can inspect what the orchestrator sent.",
    },
    {
      company: "WSP",
      href: "#",
      badges: [],
      location: "Bengaluru, India",
      title: "AI Intern",
      logoUrl: "/wsp.svg",
      start: "Jul 2026",
      end: "Present",
      description:
        "Working with WSP’s engineering teams in Bengaluru to bring AI into their day-to-day workflows. • Building internal automation tools for repeatable engineering tasks, including LLM workflows that coordinate tools across several steps. • Developing the backend APIs and data-processing pipelines that those workflows rely on.",
    },
    {
      company: "Orydle",
      href: "#",
      badges: [],
      location: "Remote",
      title: "Software Engineer Intern",
      logoUrl: "/ordyle image.jpg",
      start: "Jan 2026",
      end:"Apr 2026",
      description:
        "Built the FastAPI and PostgreSQL backend for an AI-powered cloud IDE. Integrated the GitHub API to ingest repositories and index individual branches for code search and contextual suggestions. • Implemented chunking, vector indexing and reranking for semantic retrieval. Async services improved backend throughput by 30%. • Added checkpointing and streamed workflow updates over WebSockets so clients could follow distributed jobs as they ran. • Reduced external LLM costs by 25% through prompt changes and structured response schemas. Added retries and fallback paths for failed agent calls.",
    },
    {
      company: "devx AI labs",
      href: "#",
      badges: [],
      location: "Surat, India",
      title: "AI/ML Intern",
      logoUrl: "/devx.jpg",
      start: "Dec 2025",
      end: "Jan 2026",
      description:
        "Built a forecasting engine for D2C inventory planning using SARIMAX and scikit-learn. Feature engineering and model calibration improved prediction accuracy by about 70%. • Produced P10, P50 and P90 forecasts so planners could compare low, median and high demand before reordering. • Cut preprocessing time by 40% using Pandas and NumPy, and served predictions through asynchronous FastAPI endpoints with sub-100ms latency. • Maintained evaluation datasets and regression tests to catch drift before deployment. Automated business report generation using Hugging Face Transformers.",
    },
    {
      company: "Traceroot AI",
      href: "https://github.com/traceroot-ai/traceroot/pull/1152",
      badges: [],
      location: "Remote",
      title: "Open Source Contributor",
      logoUrl: "/traceroot-ai.png",
      start: "2026",
      end: "2026",
      description:
        "Merged PR #1152 to traceroot-ai/traceroot, shipping a version badge feature. • Reviewed and approved by project maintainers before merge.",
    },
    {
      company: "TracerCloud",
      href: "https://github.com/Tracer-Cloud/opensre/pull/2761",
      badges: [],
      location: "Remote",
      title: "Open Source Contributor",
      logoUrl: "/tracercloud.png",
      start: "2026",
      end: "2026",
      description:
        "Merged PR #2761 to Tracer-Cloud/opensre, adding types-PyYAML stubs to dev dependencies. • Removed type: ignore[import-untyped] suppressions from YAML imports. • Enabled full mypy type-checking of PyYAML usage with no runtime changes.",
    },
  ],
  education: [
    {
      school: "Manipal University Jaipur",
      href: "https://jaipur.manipal.edu",
      degree: "Bachelor of Technology (B.Tech), Computer Science",
      logoUrl: "/muj.jpg",
      start: "Aug 2023",
      end: "Aug 2027",
    },
    {
      school: "Narayana Institute",
      href: "https://www.narayanagroup.com",
      degree: "Class 12 – Integrated PCM",
      logoUrl: "/narayana.jpg",
      start: "Apr 2021",
      end: "Jun 2023",
    },
    {
      school: "Maheshwari Vidhya Peeth",
      href: "",
      degree: "Class 10",
      logoUrl: "/mvp.jpg",
      start: "Apr 2010",
      end: "Apr 2021",
    },
  ] as Array<{
    school: string;
    href: string;
    degree: string;
    logoUrl: string;
    start: string;
    end: string;
  }>,
  projects: [
    {
      title: "GATEWISE",
      href: "https://github.com/ApexYash11/Gatewise",
      dates: "2026",
      active: false,
      description:
        "Gatewise reviews a pull request by asking six versioned questions about its risk, category and review needs. A typed Jev model evaluates the diff, and the dashboard preserves each decision alongside the action it would trigger. Planning and execution are separate, so a maintainer can inspect the reasoning before applying an action.",
      technologies: ["Python", "FastAPI", "LLMs", "Agentic AI", "Security", "Observability"],
      video: "/gatewise.mp4",
      links: [
        {
          type: "Source",
          href: "https://github.com/ApexYash11/Gatewise",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Case Study",
          href: "/case-study/gatewise",
          icon: <Icons.notion className="size-3" />,
        },
      ],
      image: "/gatewise.jpg",
      mediaAspectRatio: "16 / 9",
    },
    {
      title: "JASPER FINANCE",
      href: "https://github.com/ApexYash11/jasper",
      dates: "",
      active: false,
      description:
        "Jasper turns a financial research question into a sequence of tasks in the terminal. Its LangGraph workflow calls research tools, validates the evidence and supports human checkpoints. Each report includes a confidence score and audit trail. Saved runs can be reopened and exported to PDF. The CLI is available on PyPI as jasper-finance.",
      technologies: ["Python", "LangChain", "LangGraph", "OpenAI", "yfinance", "Agentic AI"],
      video: "/jasper-demo.mp4",
      links: [
        {
          type: "Source",
          href: "https://github.com/ApexYash11/jasper",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Case Study",
          href: "/case-study/jasper",
          icon: <Icons.notion className="size-3" />,
        },
        {
          type: "PyPI",
          href: "https://pypi.org/project/jasper-finance/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/jasper.png",
      mediaAspectRatio: "16 / 9",
    },
    {
      title: "STOCKIQ",
      href: "https://github.com/ApexYash11/StockIQ",
      dates: "",
      active: false,
      description:
        "StockIQ turns order history and inventory events into weekly demand forecasts for D2C teams. It estimates low, median and high demand for each SKU, then uses lead times and minimum order quantities to recommend what to reorder and where to allocate stock. A separate risk score helps teams assess cash-on-delivery orders.",
      technologies: ["Python", "Pandas", "NumPy", "Statsmodels", "FastAPI", "Streamlit"],
      video: "/stock-iq.mp4",
      links: [
        {
          type: "Source",
          href: "https://github.com/ApexYash11/StockIQ",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Case Study",
          href: "/case-study/stockiq",
          icon: <Icons.notion className="size-3" />,
        },
      ],
      image: "/stock_IQ.png",
      mediaAspectRatio: "16 / 9",
    },
    {
      title: "CLAIMWISE",
      href: "https://github.com/ApexYash11/Claimwise",
      dates: "",
      active: false,
      description:
        "ClaimWise lets a policyholder upload insurance documents, compare coverage side by side and ask questions about specific terms. The backend parses and chunks each document, retrieves and reranks relevant passages, and extracts coverage details for the comparison view. Optimizing that pipeline reduced response latency by about 60%.",
      technologies: ["Next.js", "FastAPI", "Supabase", "Groq", "Gemini", "RAG"],
      video: undefined,
      links: [
        {
          type: "Source",
          href: "https://github.com/ApexYash11/Claimwise",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Case Study",
          href: "/case-study/claimwise",
          icon: <Icons.notion className="size-3" />,
        },
      ],
      image: "/claimwise.jpg",
      mediaAspectRatio: "16 / 9",
    },
    {
      title: "WEALTHIFY",
      href: "https://github.com/ApexYash11/Wealthifyy",
      dates: "",
      active: false,
      description:
        "Wealthify gives each user a view of their expenses, budgets and spending forecasts. Its FastAPI backend categorizes transactions and predicts future expenses, while the Next.js dashboard reads user-specific analytics through REST endpoints. Tuning Supabase queries improved data sync performance by 35%.",
      technologies: ["Next.js", "FastAPI", "Supabase"],
      video: undefined,
      links: [
        {
          type: "Source",
          href: "https://github.com/ApexYash11/Wealthifyy",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Case Study",
          href: "/case-study/wealthify",
          icon: <Icons.notion className="size-3" />,
        },
      ],
      image: "/wealthify.png",
      mediaAspectRatio: "16 / 9",
    },
    {
      title: "REVIEWMIND",
      href: "https://github.com/ApexYash11/ReviewMind",
      dates: "2026",
      active: false,
      description:
        "ReviewMind helps a product team see which parts of a product customers praise or complain about. Users paste reviews or upload a file, then explore sentiment by aspect, recurring complaints and answers grounded in the review text. A local demo mode returns the same structured results without an API key.",
      technologies: ["Python", "Streamlit", "NLP", "LLMs"],
      video: undefined,
      links: [
        {
          type: "Source",
          href: "https://github.com/ApexYash11/ReviewMind",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/reviewmind.png",
      mediaAspectRatio: "16 / 9",
    },
    {
      title: "TRUSTLEDGER",
      href: "https://github.com/ApexYash11/TrustLedger",
      dates: "2026",
      active: false,
      description:
        "Built with Team Diet Coke for the Deloitte capstone at Manipal University Jaipur. TrustLedger captures the evidence, recommendation and review history behind an AI-assisted decision. A reviewer can replay the trail, check its SHA-256 hash chain for edits and route high-risk cases to a person before finalization.",
      technologies: ["Next.js", "FastAPI", "PostgreSQL", "Server-Sent Events"],
      video: undefined,
      links: [
        {
          type: "Source",
          href: "https://github.com/ApexYash11/TrustLedger",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/trustledger.png",
      mediaAspectRatio: "16 / 9",
    },
    {
      title: "ARGUS",
      href: "https://github.com/ApexYash11/Argus",
      dates: "2026",
      active: false,
      description:
        "Argus is a command-line spending auditor for startups. It ingests financial exports, runs seven deterministic checks and attaches an evidence trail to each finding. An analyst can filter for issues such as duplicate payments, inspect the underlying evidence, and mark a finding as dismissed or resolved with a reason.",
      technologies: ["TypeScript", "Bun", "CLI"],
      video: undefined,
      links: [
        {
          type: "Source",
          href: "https://github.com/ApexYash11/Argus",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/argus-cli.svg",
      mediaAspectRatio: "16 / 9",
    },
    {
      title: "TRADEGUARDAI",
      href: "https://github.com/ApexYash11/TradeguardAI",
      dates: "",
      active: false,
      description:
        "TradeGuardAI brings trade disruptions and supply-chain risk into a single analytics dashboard. It summarizes news for risk monitoring and pairs those updates with SKU-level analytics and a Global Trade Risk Index. A FastAPI service supplies the data to the Next.js frontend.",
      technologies: ["Next.js", "FastAPI", "LangChain", "SQLAlchemy"],
      video: undefined,
      links: [
        {
          type: "Source",
          href: "https://github.com/ApexYash11/TradeguardAI",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/trade Guard AI.png",
      mediaAspectRatio: "16 / 9",
    },
  ],
  hackathons: [],
} as const;
