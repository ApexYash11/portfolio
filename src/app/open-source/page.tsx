import type { Metadata } from "next";
import Link from "next/link";
import { OpenSourceList } from "@/components/section/open-source-list";
import "../reading.css";

export const metadata: Metadata = {
  title: "Open-source contributions",
  description: "Browse Yash Maheshwari’s merged pull requests across selected public repositories.",
  alternates: { canonical: "/open-source" },
};

export default function OpenSourceArchivePage() {
  return (
    <main className="reader">
      <header className="reader-header">
        <Link href="/#open-source" prefetch={false} className="reader-back">Back to open source</Link>
        <h1>Open-source contributions</h1>
      </header>
      <div className="flex flex-col gap-4">
        <OpenSourceList />
      </div>
    </main>
  );
}
