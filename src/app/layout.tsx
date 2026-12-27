import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { DATA } from "@/data/resume";
import type { Metadata } from "next";
import "./globals.css";
import MotionGate from "@/components/motion-gate";
import { Analytics } from "@vercel/analytics/react";

const indexable = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production";
const description = "Yash Maheshwari’s portfolio, with AI and backend engineering work, open-source contributions, project case studies and technical writing.";

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: "Yash",
    template: "%s | Yash",
  },
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Yash Maheshwari | AI/ML Engineer — Agentic AI, RAG & Backend",
    description,
    url: DATA.url,
    siteName: `${DATA.name}`,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Yash Maheshwari — AI/ML Engineer portfolio",
      },
    ],
  },
  robots: {
    index: indexable,
    follow: true,
    googleBot: {
      index: indexable,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: "Yash Maheshwari | AI/ML Engineer — Agentic AI, RAG & Backend",
    description,
    card: "summary_large_image",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/dm-sans.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/instrument-serif-regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/instrument-serif-italic.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.__motionFallback=setTimeout(function(){document.documentElement.setAttribute('data-motion-fallback','')},2500);`,
          }}
        />
        <noscript>
          <style>{`
            [style*="opacity: 0"], [style*="opacity:0"] {
              opacity: 1 !important;
              filter: none !important;
              transform: none !important;
            }
          `}</style>
        </noscript>
      </head>
      <body className="min-h-screen bg-background font-sans antialiased">
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "@id": `${DATA.url}/#yash`,
              name: DATA.name,
              url: DATA.url,
              image: new URL(DATA.avatarUrl, DATA.url).href,
              jobTitle: "AI/ML Engineer",
              sameAs: Object.values(DATA.contact.social)
                .map((profile) => profile.url)
                .filter((url) => url.startsWith("https://")),
            }).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeProvider attribute="class" defaultTheme="light">
          <MotionGate />
          <a className="skip-link" href="#page-content">Skip to content</a>
          <Navbar />
          <div id="page-content" tabIndex={-1} className="site-shell">{children}</div>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
