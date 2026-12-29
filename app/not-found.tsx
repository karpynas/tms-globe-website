import type { Metadata } from "next";
import SiteLayout from "./(site)/layout";
import { PageSections } from "@/components/sections/PageSections";

export const metadata: Metadata = { title: "Puslapis nerastas | TMS Globe" };

export default function NotFound() {
  return (
    <SiteLayout>
      <PageSections
        sections={[
          {
            type: "hero",
            breadcrumbs: [{ label: "Pradžia", href: "/lt/" }, { label: "Puslapis nerastas" }],
            title: "Tokio puslapio nėra",
            size: 54,
            lead: "Adresas galėjo pasikeisti. Grįžkite į pradžią arba atverkite sistemos apžvalgą.",
            actions: [
              { label: "Į pradžią", href: "/lt/", variant: "primary" },
              { label: "Sistemos apžvalga", href: "/lt/tms-sistema/", variant: "secondary" },
            ],
          },
        ]}
      />
    </SiteLayout>
  );
}
