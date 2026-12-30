"use client";

import Link from "next/link";
import type { HeroSection } from "@/content/types";
import { useT } from "@/lib/i18n/client";
import styles from "./hero.module.css";

export function Breadcrumbs({ items }: { items: HeroSection["breadcrumbs"] }) {
  const t = useT();
  return (
    <nav aria-label={t("Kelias")} className={styles.breadcrumbs}>
      <ol>
        {items.map((item) => (
          <li key={item.label}>
            {item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
