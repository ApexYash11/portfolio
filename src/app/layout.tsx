import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import type { Metadata } from "next";
import "./globals.css";
import MotionGate from "@/components/motion-gate";
import { Analytics } from "@vercel/analytics/react";

const SITE_URL = "https://yashmaheshwari.is-a.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Yash Maheshwari | AI/ML Engineer — Agentic AI, RAG & Backend",
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Yash Maheshwari | AI/ML Engineer — Agentic AI, RAG & Backend",
    description: DATA.description,
    url: SITE_URL,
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
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: "Yash Maheshwari | AI/ML Engineer — Agentic AI, RAG & Backend",
    card: "summary_large_image",
    images: ["/og-image.jpg"],
  },
  verification: {
    google: "",
    yandex: "",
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
        <meta httpEquiv="Content-Security-Policy" content="frame-ancestors 'none';" />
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
              name: "Yash Maheshwari",
              jobTitle: "AI/ML Engineer",
              alumniOf: "Manipal University Jaipur",
              sameAs: [
                "https://github.com/ApexYash11",
                "https://linkedin.com/in/yash-maheshwari-3b891a307",
                "https://x.com/YashMah11",
                "https://instagram.com/yash_maheshwari_11",
              ],
            }),
          }}
        />
        <ThemeProvider attribute="class" defaultTheme="light">
          <TooltipProvider delayDuration={0}>
            <MotionGate />
            <a className="skip-link" href="#page-content">Skip to content</a>
            <Navbar />
            <div id="page-content" tabIndex={-1} className="site-shell">{children}</div>
            <Analytics />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
