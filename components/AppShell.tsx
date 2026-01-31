"use client";

import { ReactNode } from "react";
import { TabBar } from "./TabBar";
import { ThemeToggle } from "./ThemeToggle";

interface AppShellProps {
  children: ReactNode;
  title?: string;
}

export function AppShell({ children, title = "日本旅遊字卡" }: AppShellProps) {
  return (
    <div className="min-h-screen flex flex-col pb-16">
      <header className="sticky top-0 z-nav flex items-center justify-between gap-2 border-b border-border bg-surface px-4 py-3 shadow-card">
        <h1 className="text-lg font-semibold text-text">{title}</h1>
        <ThemeToggle />
      </header>
      <main className="flex-1 px-4 py-4">{children}</main>
      <TabBar />
    </div>
  );
}
