"use client";

import Link from "next/link";

interface EmptyStateProps {
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  className?: string;
}

export function EmptyState({
  title,
  description,
  actionLabel = "回首頁",
  actionHref = "/",
  className = "",
}: EmptyStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-lg border border-border bg-surface p-8 text-center shadow-card ${className}`}
      role="status"
      aria-live="polite"
    >
      <p className="text-lg font-medium text-text">{title}</p>
      {description && (
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">{description}</p>
      )}
      {actionHref && (
        <Link
          href={actionHref}
          className="btn-base mt-4 bg-[var(--color-primary)] text-white hover:opacity-90 focus:ring-[var(--color-primary)]"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
