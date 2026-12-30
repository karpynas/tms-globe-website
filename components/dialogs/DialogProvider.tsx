"use client";

import { createContext, useCallback, useContext, useState } from "react";
import dynamic from "next/dynamic";
import { track } from "@/lib/integrations/analytics";
import type { DialogId } from "@/content/types";

export type AnyDialog = DialogId | "cookies";

const DialogContext = createContext<(dialog: AnyDialog) => void>(() => {});

// Langų kodas įkeliamas tik tada, kai lankytojas pirmą kartą atveria langą.
const SiteDialog = dynamic(() => import("./SiteDialog"), { ssr: false });

export function DialogProvider({ testMode, children }: { testMode: boolean; children: React.ReactNode }) {
  const [current, setCurrent] = useState<AnyDialog | null>(null);
  const open = useCallback((dialog: AnyDialog) => {
    setCurrent(dialog);
    if (dialog !== "cookies") track({ name: "dialog_open", dialog });
  }, []);
  const close = useCallback(() => setCurrent(null), []);
  return (
    <DialogContext.Provider value={open}>
      {children}
      {current && <SiteDialog key={current} dialog={current} testMode={testMode} onClose={close} />}
    </DialogContext.Provider>
  );
}

export const useDialog = () => useContext(DialogContext);

type ButtonProps = { dialog: AnyDialog; className?: string; children: React.ReactNode };

export function DialogButton({ dialog, className, children }: ButtonProps) {
  const open = useDialog();
  return (
    <button type="button" className={className} aria-haspopup="dialog" onClick={() => open(dialog)}>
      {children}
    </button>
  );
}
