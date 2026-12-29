"use client";

import { useRef } from "react";
import { languages } from "@/content/special";
import { useDialog } from "@/components/dialogs/DialogProvider";
import { Chevron, Icon } from "@/components/ui/Icon";
import { useDismiss } from "./useDismiss";
import styles from "./layout.module.css";

export function LanguageMenu({ placement }: { placement: "header" | "footer" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useDismiss(ref);
  const openDialog = useDialog();

  return (
    <div ref={ref} className={styles.language} data-placement={placement}>
      <button
        type="button"
        className={styles.languageButton}
        aria-expanded={open}
        aria-label="Kalba: LT, lietuvių"
        onClick={() => setOpen(!open)}
      >
        <Icon name="globe" size={18} />
        LT
        <Chevron size={8} />
      </button>
      <ul className={styles.languageList} data-tone="white" hidden={!open}>
        {languages.map(({ code, name }) => (
          <li key={code}>
            <button
              type="button"
              lang={code.toLowerCase()}
              aria-current={code === "LT" ? "true" : undefined}
              onClick={() => {
                setOpen(false);
                if (code !== "LT") openDialog("language");
              }}
            >
              <span>{code}</span>
              {name}
              {code === "LT" && <Icon name="check" size={18} />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
