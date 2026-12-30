import type { Viewport } from "next";
import { DialogProvider } from "@/components/dialogs/DialogProvider";
import { fontClass } from "@/lib/fonts";
import { I18nProvider } from "@/lib/i18n/client";
import type { Locale } from "@/lib/i18n/config";
import { clientMessages, getI18n } from "@/lib/i18n/server";
import { isProduction } from "@/lib/site";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Motion } from "./Motion";
import "@/app/globals.css";

export const siteViewport: Viewport = { themeColor: "#0d1666" };

/** Bendras visų puslapių karkasas viena kalba. */
export function SiteShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const { t } = getI18n(locale);
  return (
    <html lang={locale} className={fontClass(locale)} data-scroll-behavior="smooth">
      <body>
        <I18nProvider locale={locale} messages={clientMessages(locale, ["ui"])}>
          <DialogProvider testMode={!isProduction}>
            <a href="#turinys" className="skip-link">{t("Pereiti prie turinio")}</a>
            <Header />
            <main id="turinys" tabIndex={-1}>{children}</main>
            <Footer />
            <Motion />
          </DialogProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
