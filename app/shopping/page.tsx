"use client";

import { useState, useMemo } from "react";
import { AppShell } from "@/components/AppShell";
import { SearchBar } from "@/components/SearchBar";
import { PhraseCard } from "@/components/PhraseCard";
import { EmptyState } from "@/components/EmptyState";
import { useFavorites } from "@/lib/hooks/useFavorites";
import { getPhrasesByCategory } from "@/data/phrases";
import { filterPhrases } from "@/lib/utils/search";
import type { Category } from "@/data/phrases";

const category: Category = "shopping";
const phrases = getPhrasesByCategory(category);

export default function ShoppingPage() {
  const [query, setQuery] = useState("");
  const { isFavorite, toggle, mounted } = useFavorites();
  const filtered = useMemo(
    () => filterPhrases(phrases, query),
    [query]
  );

  return (
    <AppShell title="購物">
      <SearchBar value={query} onChange={setQuery} className="mb-4" />
      {filtered.length === 0 ? (
        <EmptyState
          title="沒有符合的結果"
          description="試試其他關鍵字"
          actionLabel="清除搜尋"
          actionHref="/shopping"
        />
      ) : (
        <ul className="space-y-4">
          {filtered.map((phrase) => (
            <li key={phrase.id}>
              <PhraseCard
                phrase={phrase}
                isFavorite={mounted ? isFavorite(phrase.id) : false}
                onToggleFavorite={() => toggle(phrase.id)}
              />
            </li>
          ))}
        </ul>
      )}
    </AppShell>
  );
}
