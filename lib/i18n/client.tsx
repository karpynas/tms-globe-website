"use client";

import { createContext, useContext, useMemo } from "react";
import { defaultLocale, type Locale } from "./config";
import { createI18n, type Messages } from "./core";

const Context = createContext<{ locale: Locale; messages: Messages }>({ locale: defaultLocale, messages: {} });

/** Naršyklėje veikiantiems komponentams perduoda tik jiems reikalingus vertimus. Vidinis papildo išorinį. */
export function I18nProvider({ locale, messages, children }: { locale: Locale; messages: Messages; children: React.ReactNode }) {
  const outer = useContext(Context).messages;
  const value = useMemo(() => ({ locale, messages: { ...outer, ...messages } }), [locale, messages, outer]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useI18n() {
  const { locale, messages } = useContext(Context);
  return useMemo(() => createI18n(locale, messages), [locale, messages]);
}

export const useT = () => useI18n().t;

/** Tekstas serverio komponentuose, kuriems vertimai neperduodami: <T text="Uždaryti" />. */
export const T = ({ text }: { text: string }) => useT()(text);
