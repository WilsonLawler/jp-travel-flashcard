"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "jp-flashcard-favorites";

function getStoredIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function setStoredIds(ids: string[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // ignore
  }
}

export function useFavorites() {
  const [ids, setIds] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setIds(getStoredIds());
    setMounted(true);
  }, []);

  const toggle = useCallback((id: string) => {
    setIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      setStoredIds(next);
      return next;
    });
  }, []);

  const isFavorite = useCallback(
    (id: string) => mounted && ids.includes(id),
    [mounted, ids]
  );

  return { favoriteIds: ids, toggle, isFavorite, mounted };
}
