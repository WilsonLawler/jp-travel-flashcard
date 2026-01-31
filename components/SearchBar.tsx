"use client";

import { useState, useEffect, useCallback } from "react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  debounceMs?: number;
  className?: string;
}

export function SearchBar({
  value,
  onChange,
  placeholder = "搜尋（中文／日文／羅馬拼音）",
  debounceMs = 300,
  className = "",
}: SearchBarProps) {
  const [local, setLocal] = useState(value);

  useEffect(() => {
    setLocal(value);
  }, [value]);

  useEffect(() => {
    const t = setTimeout(() => onChange(local), debounceMs);
    return () => clearTimeout(t);
  }, [local, debounceMs, onChange]);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => setLocal(e.target.value),
    []
  );

  return (
    <input
      type="search"
      value={local}
      onChange={handleChange}
      placeholder={placeholder}
      className={`w-full rounded-md border border-border bg-surface px-4 py-2 text-base text-text placeholder-[var(--color-text-muted)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2 ${className}`}
      aria-label="搜尋字卡"
    />
  );
}
