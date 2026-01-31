"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", label: "首頁" },
  { href: "/dining", label: "用餐" },
  { href: "/transport", label: "交通" },
  { href: "/shopping", label: "購物" },
  { href: "/favorites", label: "收藏" },
] as const;

export function TabBar() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-nav flex border-t border-border bg-surface shadow-elevated"
      role="navigation"
      aria-label="主要導覽"
    >
      <ul className="flex w-full">
        {tabs.map(({ href, label }) => {
          const isActive =
            href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                className={`flex flex-col items-center justify-center py-2 text-xs font-medium transition-colors ${
                  isActive
                    ? "text-[var(--color-primary)]"
                    : "text-[var(--color-text-muted)] hover:text-text"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
