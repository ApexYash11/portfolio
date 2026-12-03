# Portfolio — Yash Maheshwari

AI/ML engineer building agentic AI systems, backend infrastructure, and production-ready RAG workflows.

Built with [Next.js](https://nextjs.org/), [shadcn/ui](https://ui.shadcn.com/), [Magic UI](https://magicui.design/), and [Tailwind CSS v4](https://tailwindcss.com/). Deployed on [Vercel](https://vercel.com).

## Features

- Single config file at [`src/data/resume.tsx`](./src/data/resume.tsx) — update everything in one place
- Next.js 16, React 19, TypeScript, Tailwind CSS v4
- MDX blog with content-collections, pagination, and syntax highlighting (Shiki dual theme)
- Dark mode support (`next-themes`)
- Animated UI: blur-fade, dock navbar, flickering grid, marquee skills
- SEO: OpenGraph, JSON-LD, auto-generated opengraph images
- GitHub stats card, daily quote card, Cal.com scheduling integration
- Fully responsive

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

Edit [`src/data/resume.tsx`](./src/data/resume.tsx) for portfolio details. Each article in [`content/`](./content) contains its metadata and published text. Markdown posts get a table of contents. MDX posts can use React components.

`pnpm build` uses the committed GitHub stats snapshot. To update it, run `pnpm stats:refresh`, review the change to `src/data/github-stats.json`, and commit it. Vercel publishes `main` automatically. The GitHub Pages backup can be deployed manually from Actions.

## License

[MIT](./LICENSE)
