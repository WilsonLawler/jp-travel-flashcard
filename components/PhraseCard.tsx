"use client";

import { useState, useCallback } from "react";
import type { Phrase } from "@/data/phrases";
import { CopyButton } from "./CopyButton";
import { TTSButton } from "./TTSButton";
import { FavoriteButton } from "./FavoriteButton";

interface PhraseCardProps {
  phrase: Phrase;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  className?: string;
}

export function PhraseCard({
  phrase,
  isFavorite,
  onToggleFavorite,
  className = "",
}: PhraseCardProps) {
  const [expanded, setExpanded] = useState(false);

  const toggleExpand = useCallback(() => setExpanded((e) => !e), []);

  return (
    <article
      className={`card-base overflow-hidden transition-[box-shadow] duration-150 ease-out ${className}`}
    >
      <button
        type="button"
        onClick={toggleExpand}
        className="w-full cursor-pointer p-4 text-left focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[var(--color-primary)]"
        aria-label={expanded ? "收合" : "展開"}
        aria-expanded={expanded}
      >
        {phrase.note && (
          <span className="mb-2 inline-block rounded-full bg-[var(--color-primary)]/15 px-2 py-0.5 text-xs text-[var(--color-primary)]">
            {phrase.note}
          </span>
        )}
        <p className="text-base font-medium text-text">{phrase.zh}</p>
        <p className="mt-1 text-lg text-text" lang="ja">
          {phrase.ja}
        </p>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]" lang="ja-Latn">
          {phrase.romaji}
        </p>
      </button>

      <div className="flex flex-wrap gap-2 border-t border-border px-4 py-3">
        <CopyButton text={phrase.ja} label="複製日文" />
        <CopyButton text={phrase.romaji} label="複製羅馬拼音" />
        <CopyButton text={phrase.zh} label="複製中文" />
        <TTSButton text={phrase.ja} label="播放" />
        <FavoriteButton
          isFavorite={isFavorite}
          onToggle={onToggleFavorite}
        />
      </div>

      {phrase.expandContent && (
        <div
          className={`grid transition-[grid-template-rows] duration-200 ease-out ${
            expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
          aria-hidden={!expanded}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="border-t border-border bg-[var(--color-background)] p-4 text-sm text-[var(--color-text-muted)]">
              {phrase.expandContent}
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
