"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "jp-flashcard-theme";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const stored = localStorage.getItem(STORAGE_KEY);
    const prefersDark =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = stored === "dark" || (stored !== "light" && prefersDark);
    setDark(isDark);
    if (isDark) root.classList.add("dark");
    else root.classList.remove("dark");
    setMounted(true);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
  };

  if (!mounted) return null;

  return (
    <button
      type="button"
      onClick={toggle}
      className={`btn-base border border-border bg-surface text-sm ${className}`}
      aria-label={dark ? "切換至淺色" : "切換至深色"}
      title={dark ? "淺色模式" : "深色模式"}
    >
      {dark ? "淺色" : "深色"}
    </button>
  );
}
