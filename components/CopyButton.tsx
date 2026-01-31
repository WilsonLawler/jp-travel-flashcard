"use client";

import { useState, useCallback } from "react";

type CopyTarget = "ja" | "romaji" | "zh";

interface CopyButtonProps {
  text: string;
  target?: CopyTarget;
  label?: string;
  className?: string;
}

export function CopyButton({
  text,
  target = "ja",
  label = "複製",
  className = "",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // fallback: do nothing or show fallback message
    }
  }, [text]);

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`btn-base border border-border bg-surface hover:bg-[hsl(220,15%,96%)] dark:hover:bg-[hsl(220,15%,18%)] ${className}`}
      aria-label={`${label}：${text.slice(0, 20)}...`}
      title={label}
    >
      {copied ? "已複製" : label}
    </button>
  );
}
