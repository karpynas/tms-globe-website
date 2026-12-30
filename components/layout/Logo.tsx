"use client";

import Image from "next/image";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/client";
import styles from "./layout.module.css";

export function Logo({ onClick }: { onClick?: () => void }) {
  const { t, path } = useI18n();
  return (
    <Link href={path("/lt/")} className={styles.logo} aria-label={t("TMS Globe – pradžia")} onClick={onClick}>
      <Image src="/logo-tms-globe.svg" alt="" width={150} height={30} unoptimized loading="eager" />
    </Link>
  );
}
