import { openSourceRepositories } from "./open-source-repositories";
import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { SiInstagram } from "react-icons/si";

export const DATA = {
  name: "Yash Maheshwari",
  initials: "YM",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://yashmaheshwari.is-a.dev",
  location: "INDIA / Open to Remote",
  locationLink: "https://www.google.com/maps/place/India",
  description:
    "AI/ML Engineer building agentic AI systems, backend infrastructure, and production-ready RAG workflows.",
  summary: [
    "I got into tech for the fun of it. I still like trying things just to see what happens.",
    "After work, “five minutes on X” usually turns into a whole thread.",
  ].join("\n\n"),
  avatarUrl: "/profile-desk.jpg",
  openSource: openSourceRepositories,
  skillGroups: [
    {
      title: "Languages",
      skills: [
        { name: "Python", icon: "python" },
        { name: "Java", icon: "java" },
        { name: "SQL", icon: "postgresql" },
        { name: "TypeScript", icon: "typescript" },
        { name: "Go", icon: "go" },
      ],
    },
    {
      title: "AI agents & retrieval",
      skills: [
        { name: "LangGraph", icon: "langgraph" },
        { name: "LangChain", icon: "langchain" },
        { name: "Tool calling", icon: "tool-calling" },
        { name: "RAG", icon: "rag" },
        { name: "Semantic search", icon: "semantic-search" },
        { name: "Retrieval reranking", icon: "retrieval-reranking" },
        { name: "Workflow checkpointing", icon: "workflow-checkpointing" },
        { name: "MCP", icon: "mcp" },
      ],
    },
    {
      title: "Machine learning & data",
      skills: [
        { name: "Scikit-learn", icon: "scikit-learn" },
        { name: "Pandas", icon: "pandas" },
        { name: "NumPy", icon: "numpy" },
        { name: "Time series forecasting", icon: "time-series-forecasting" },
        { name: "Matplotlib", icon: "matplotlib" },
        { name: "Power BI", icon: "power-bi" },
        { name: "NLP", icon: "nlp" },
      ],
    },
    {
      title: "Web, APIs & databases",
      skills: [
        { name: "FastAPI", icon: "fastapi" },
        { name: "Async Python", icon: "python" },
        { name: "WebSockets", icon: "websockets" },
        { name: "PostgreSQL", icon: "postgresql" },
        { name: "Next.js", icon: "next-js" },
        { name: "Supabase", icon: "supabase" },
      ],
    },
    {
      title: "Testing & delivery",
      caseStudy: { label: "Used in Gatewise", href: "/case-study/gatewise" },
      skills: [
        { name: "LLM evaluation", icon: "llm-evaluation" },
        { name: "pytest", icon: "pytest" },
        { name: "GitHub Actions", icon: "github-actions" },
        { name: "Docker", icon: "docker" },
        { name: "Git", icon: "git" },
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
      start: "May 2026",
      end: "Present",
      featuredContribution:
        "Fixed session controls that could affect the wrong coding agent after a tab switch.",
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
      featuredContribution:
        "Building internal automation tools for repeatable engineering tasks, including LLM workflows that coordinate tools across several steps.",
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
      featuredContribution:
        "Async services improved backend throughput by 30%; prompt changes and structured response schemas cut external LLM costs by 25%.",
      description:
        "Async services improved backend throughput by 30%; prompt changes and structured response schemas cut external LLM costs by 25%. • Built the FastAPI and PostgreSQL backend for an AI-powered cloud IDE. • Integrated the GitHub API to ingest repositories and index individual branches for code search and contextual suggestions. • Implemented chunking, vector indexing and reranking for semantic retrieval. • Added checkpointing and streamed workflow updates over WebSockets so clients could follow distributed jobs as they ran. • Added retries and fallback paths for failed agent calls.",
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
      featuredContribution:
        "Feature engineering and model calibration improved forecast accuracy by about 70%; Pandas and NumPy cut preprocessing time by 40%.",
      description:
        "Feature engineering and model calibration improved forecast accuracy by about 70%; Pandas and NumPy cut preprocessing time by 40%. • Built a forecasting engine for D2C inventory planning using SARIMAX and scikit-learn. • Produced P10, P50 and P90 forecasts so planners could compare low, median and high demand before reordering. • Served predictions through asynchronous FastAPI endpoints with sub-100ms latency. • Maintained evaluation datasets and regression tests to catch drift before deployment. • Automated business report generation using Hugging Face Transformers.",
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
      title: "Gatewise",
      featured: true,
      homepageSummary: "Reviews pull requests for risk and missing checks, then saves its decisions and proposed next steps for maintainers.",
      href: "https://github.com/ApexYash11/Gatewise",
      dates: "2026",
      active: false,
      description:
        "A server could crash on startup when its GPU reported it was ready but couldn’t run a calculation. Gatewise reviewed the proposed fix, rated it moderate risk and recommended extra CI tests and a maintainer review. The dashboard saves all six review decisions so a maintainer can inspect the plan before acting.",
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
      homepagePoster: "gatewise",
      mediaAspectRatio: "16 / 9",
    },
    {
      title: "Jasper Finance",
      homepageSummary: "Plans multi-step financial research, validates tool results, and saves reports with confidence scores and an audit trail.",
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
      homepagePoster: "jasper",
      mediaAspectRatio: "16 / 9",
    },
    {
      title: "StockIQ",
      homepageSummary: "Forecasts weekly demand and turns low, median, and high estimates into reorder and warehouse allocation recommendations.",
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
      homepageThumbnail: "stockiq",
      mediaAspectRatio: "16 / 9",
    },
    {
      title: "ClaimWise",
      homepageSummary: "Compares insurance policies and answers coverage questions; retrieval-pipeline optimization reduced response latency by about 60%.",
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
      homepageThumbnail: "claimwise",
      mediaAspectRatio: "16 / 9",
    },
    {
      title: "Wealthify",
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
      title: "ReviewMind",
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
      title: "TrustLedger",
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
      title: "Argus",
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
      title: "TradeGuardAI",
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
