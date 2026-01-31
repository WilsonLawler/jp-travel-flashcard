import Link from "next/link";
import { AppShell } from "@/components/AppShell";

const categories = [
  { href: "/dining", label: "用餐", desc: "點餐、結帳、口味" },
  { href: "/transport", label: "交通", desc: "月台、買票、問路" },
  { href: "/shopping", label: "購物", desc: "問價、免稅、試穿" },
] as const;

export default function HomePage() {
  return (
    <AppShell title="日本旅遊字卡">
      <p className="mb-6 text-sm text-[var(--color-text-muted)]">
        日本旅遊常見問答：中日文對照字卡，含羅馬拼音與發音。點選分類開始。
      </p>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map(({ href, label, desc }) => (
          <li key={href}>
            <Link
              href={href}
              className="card-base block p-4 transition-shadow hover:shadow-elevated focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2"
            >
              <span className="font-medium text-text">{label}</span>
              <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                {desc}
              </p>
            </Link>
          </li>
        ))}
      </ul>
      <section className="mt-8">
        <Link
          href="/favorites"
          className="card-base block p-4 text-[var(--color-primary)] transition-shadow hover:shadow-elevated focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2"
        >
          我的收藏
        </Link>
      </section>
    </AppShell>
  );
}
