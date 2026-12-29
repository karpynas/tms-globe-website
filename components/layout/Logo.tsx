import Image from "next/image";
import Link from "next/link";
import styles from "./layout.module.css";

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/lt/" className={styles.logo} aria-label="TMS Globe – pradžia" onClick={onClick}>
      <Image src="/logo-tms-globe.svg" alt="" width={150} height={30} unoptimized loading="eager" />
    </Link>
  );
}
