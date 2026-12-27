"use client";

import { useTheme } from "next-themes";
import type { ReactNode } from "react";

export function ModeToggle({ className, children }: { className: string; children: ReactNode }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Toggle light and dark theme"
      className={className}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      {children}
    </button>
  );
}
