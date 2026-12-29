"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { externalLinks, mainMenu } from "@/content/navigation";
import type { ButtonAction } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { Chevron } from "@/components/ui/Icon";
import { LanguageMenu } from "./LanguageMenu";
import { Logo } from "./Logo";
import styles from "./layout.module.css";

const demo: ButtonAction = { label: "Užsisakyti demonstraciją", dialog: "demo", variant: "primary" };

export function Header() {
  const pathname = usePathname();
  // Naujame puslapyje meniu visada pradedamas uždarytas.
  return <HeaderBar key={pathname} pathname={pathname} />;
}

function HeaderBar({ pathname }: { pathname: string }) {
  const ref = useRef<HTMLElement>(null);
  const [group, setGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isOpen = group !== null || mobileOpen;

  const close = () => {
    setGroup(null);
    setMobileOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onPointer = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node) && !(event.target as Element).closest("dialog")) close();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || document.querySelector("dialog[open]")) return;
      const trigger = ref.current?.querySelector<HTMLElement>(
        mobileOpen ? "[data-burger]" : "nav [aria-expanded=true]",
      );
      close();
      trigger?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen, mobileOpen]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", mobileOpen);
    return () => document.documentElement.classList.remove("menu-open");
  }, [mobileOpen]);

  const isHome = pathname === "/lt/" || pathname === "/lt";
  const demoAction = isHome ? { ...demo, variant: "secondary" as const } : demo;

  return (
    <header ref={ref} className={styles.header} data-open={isOpen} data-mobile-open={mobileOpen}>
      <div className={styles.bar}>
        <Logo onClick={close} />
        <nav id="main-menu" className={styles.nav} aria-label="Pagrindinis meniu">
          <ul className={styles.menu}>
            {mainMenu.map((item) =>
              item.columns ? (
                <li key={item.label}>
                  <button
                    type="button"
                    className={styles.menuButton}
                    aria-expanded={group === item.label}
                    onClick={() => setGroup(group === item.label ? null : item.label)}
                  >
                    {item.label}
                    <Chevron />
                  </button>
                  <div className={styles.panel} hidden={group !== item.label} data-single={item.columns.length === 1}>
                    {item.columns.map((column) => (
                      <div key={column.title} className={styles.panelColumn}>
                        <p>{column.title}</p>
                        <div className={styles.panelLinks}>
                          {column.links.map((links) => (
                            <ul key={links[0].href}>
                              {links.map((link) => (
                                <li key={link.href}>
                                  <Link
                                    href={link.href}
                                    onClick={close}
                                    aria-current={pathname === link.href ? "page" : undefined}
                                  >
                                    {link.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </li>
              ) : (
                <li key={item.label}>
                  <Link
                    href={item.href!}
                    className={styles.menuButton}
                    onClick={close}
                    aria-current={pathname === item.href ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
          <div className={styles.mobileActions}>
            <Button action={demo} />
            <a href={externalLinks.login}>Prisijungti</a>
          </div>
        </nav>
        <div className={styles.tools}>
          <LanguageMenu placement="header" />
          <a href={externalLinks.login} className={styles.login}>
            Prisijungti
          </a>
          <Button action={demoAction} size="medium" className={styles.demo} />
          <button
            type="button"
            className={styles.burger}
            data-burger
            aria-expanded={mobileOpen}
            aria-controls="main-menu"
            aria-label={mobileOpen ? "Uždaryti meniu" : "Atverti meniu"}
            onClick={() => (mobileOpen ? close() : setMobileOpen(true))}
          >
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
