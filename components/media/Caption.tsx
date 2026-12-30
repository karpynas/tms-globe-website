"use client";

import { useI18n } from "@/lib/i18n/client";
import { defaultLocale } from "@/lib/i18n/config";

/** Vaizdo parašas. Tikri sistemos ekranai nufotografuoti lietuviškai, todėl kitomis kalbomis tai nurodoma. */
export function Caption({ text, src }: { text?: string; src?: string }) {
  const { t, locale } = useI18n();
  const note = locale !== defaultLocale && src?.startsWith("/images/ekranas-") && t("Ekranas lietuvių kalba");
  if (!text && !note) return null;
  return <figcaption>{[text, note].filter(Boolean).join(" · ")}</figcaption>;
}
