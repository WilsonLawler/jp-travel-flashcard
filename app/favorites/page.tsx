"use client";

import { useMemo } from "react";
import { AppShell } from "@/components/AppShell";
import { PhraseCard } from "@/components/PhraseCard";
import { EmptyState } from "@/components/EmptyState";
import { useFavorites } from "@/lib/hooks/useFavorites";
import { getPhraseById } from "@/data/phrases";

export default function FavoritesPage() {
  const { favoriteIds, isFavorite, toggle, mounted } = useFavorites();
  const favoritePhrases = useMemo(
    () =>
      favoriteIds
        .map((id) => getPhraseById(id))
        .filter((p): p is NonNullable<typeof p> => p != null),
    [favoriteIds]
  );

  if (!mounted) {
    return (
      <AppShell title="收藏">
        <p className="text-[var(--color-text-muted)]">載入中…</p>
      </AppShell>
    );
  }

  return (
    <AppShell title="收藏">
      {favoritePhrases.length === 0 ? (
        <EmptyState
          title="還沒有收藏任何字卡"
          description="到用餐、交通或購物分類中點「收藏」加入"
          actionLabel="去逛逛"
          actionHref="/"
        />
      ) : (
        <ul className="space-y-4">
          {favoritePhrases.map((phrase) => (
            <li key={phrase.id}>
              <PhraseCard
                phrase={phrase}
                isFavorite={isFavorite(phrase.id)}
                onToggleFavorite={() => toggle(phrase.id)}
              />
            </li>
          ))}
        </ul>
      )}
    </AppShell>
  );
}
