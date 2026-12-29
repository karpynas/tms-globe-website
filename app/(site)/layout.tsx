import { DialogProvider } from "@/components/dialogs/DialogProvider";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Motion } from "@/components/layout/Motion";
import { isProduction } from "@/lib/site";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <DialogProvider testMode={!isProduction}>
      <a href="#turinys" className="skip-link">
        Pereiti prie turinio
      </a>
      <Header />
      <main id="turinys" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <Motion />
    </DialogProvider>
  );
}
