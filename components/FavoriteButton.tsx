"use client";

interface FavoriteButtonProps {
  isFavorite: boolean;
  onToggle: () => void;
  label?: string;
  className?: string;
}

export function FavoriteButton({
  isFavorite,
  onToggle,
  label,
  className = "",
}: FavoriteButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`btn-base border border-border bg-surface hover:bg-[hsl(220,15%,96%)] dark:hover:bg-[hsl(220,15%,18%)] ${className}`}
      aria-label={isFavorite ? "取消收藏" : "加入收藏"}
      aria-pressed={isFavorite}
      title={label ?? (isFavorite ? "取消收藏" : "收藏")}
    >
      {isFavorite ? "已收藏" : "收藏"}
    </button>
  );
}
