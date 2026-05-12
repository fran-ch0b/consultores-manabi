"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10" />
    );
  }

  const next = resolvedTheme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-foreground/10 bg-background/60 text-sm transition hover:border-brand/40 hover:text-brand"
      aria-label="Alternar tema"
      title={theme === "system" ? "Tema del sistema" : `Tema: ${resolvedTheme}`}
    >
      {resolvedTheme === "dark" ? "☾" : "☀"}
    </button>
  );
}
