import type { Metadata } from "next";
import Image from "next/image";
import { safeReturnPath } from "@/lib/access";
import { buttonClass } from "@/components/ui/buttonClass";
import styles from "./prieiga.module.css";

export const metadata: Metadata = { title: "Bandomoji svetainė | TMS Globe" };

export default async function AccessPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { klaida, i } = await searchParams;
  return (
    <main className={styles.page} data-tone="dark">
      <Image src="/logo-tms-globe.svg" alt="TMS Globe" width={203} height={40} unoptimized loading="eager" />
      <form method="post" action="/api/prieiga/" className={styles.card} data-tone="white">
        <h1>Bandomoji svetainė</h1>
        <p>Ji dar neviešinama. Įveskite slaptažodį, kurį gavote su nuoroda.</p>
        <input type="hidden" name="i" value={safeReturnPath(i)} />
        <label htmlFor="password">Slaptažodis</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          aria-describedby={klaida ? "password-error" : undefined}
          aria-invalid={klaida ? true : undefined}
        />
        {klaida && (
          <p id="password-error" role="alert" className={styles.error}>
            Slaptažodis neteisingas. Bandykite dar kartą.
          </p>
        )}
        <button type="submit" className={buttonClass("primary")}>
          Atidaryti svetainę
        </button>
      </form>
    </main>
  );
}
