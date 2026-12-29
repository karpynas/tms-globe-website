import type { LinkRef } from "./types";

export const contacts = {
  phone: { label: "+370 676 32222", href: "tel:+37067632222" },
  email: { label: "info@tmsglobe.com", href: "mailto:info@tmsglobe.com" },
  linkedin: "https://www.linkedin.com/company/tms-globe/",
};

export const externalLinks = {
  login: "https://tmsglobe.com/lt/accounts/login/",
  privacy: "https://tmsglobe.com/lt/privacy-policy/",
};

type MenuLink = LinkRef & { text?: string };
type MenuColumn = { title: string; links: MenuLink[] };
export type MenuItem = { label: string; href?: string; columns?: MenuColumn[] };

const system = {
  overview: { label: "Sistemos apžvalga", href: "/lt/tms-sistema/", text: "Visos sritys vienoje vietoje" },
  orders: { label: "Užsakymų valdymas", href: "/lt/tms-sistema/uzsakymu-valdymas/" },
  planning: { label: "Transporto planavimas", href: "/lt/tms-sistema/transporto-planavimas/" },
  fleet: { label: "Transporto parko valdymas", href: "/lt/tms-sistema/transporto-parko-valdymas/" },
  repairs: { label: "Remontų valdymas", href: "/lt/tms-sistema/remontu-valdymas/" },
  drivers: { label: "Vairuotojų valdymas", href: "/lt/tms-sistema/vairuotoju-valdymas/" },
  finance: { label: "Finansai ir pelningumas", href: "/lt/tms-sistema/finansai-ir-pelningumas/" },
  clients: { label: "Klientai ir dokumentai", href: "/lt/tms-sistema/klientai-ir-dokumentai/" },
  integrations: { label: "Integracijos", href: "/lt/integracijos/" },
};
const solutions = [
  { label: "Vežėjams", href: "/lt/sprendimai/vezejams/", text: "Savo parkas ir reisai" },
  { label: "Ekspeditoriams", href: "/lt/sprendimai/ekspeditoriams/", text: "Partnerių transportas" },
];
const ai = [
  { label: "AI ir automatizavimas", href: "/lt/ai/", text: "Kas veikia, kas įjungiama, kas planuojama" },
  { label: "AI užsakymų nuskaitymas", href: "/lt/ai/uzsakymu-nuskaitymas/", text: "Įjungiama pagal poreikį" },
  { label: "AI analitika (MCP)", href: "/lt/ai/mcp/", text: "Įjungiama pagal poreikį" },
];
const services = [
  { label: "Paslaugų apžvalga", href: "/lt/paslaugos/", text: "Nuo analizės iki tobulinimo" },
  { label: "Procesų analizė ir konsultacijos", href: "/lt/paslaugos/procesu-analize/", text: "Kaip dirbate ir ką keisti" },
  { label: "Diegimas ir individualūs sprendimai", href: "/lt/paslaugos/diegimas/", text: "Duomenys, mokymai, integracijos" },
];
const pricing = { label: "Kainodara", href: "/lt/kainodara/" };
const company = [
  { label: "Įmonė ir komanda", href: "/lt/apie-mus/", text: "Žmonės, su kuriais dirbsite" },
  { label: "Žinių centras", href: "/lt/ziniu-centras/", text: "Straipsniai transporto įmonėms" },
  { label: "Sistemos demonstracijos", href: "/lt/demonstracijos/", text: "Trumpi vaizdo įrašai" },
  { label: "Kontaktai", href: "/lt/kontaktai/", text: "Telefonas ir el. paštas" },
];

export const mainMenu: MenuItem[] = [
  {
    label: "Sistema",
    columns: [
      { title: "Sistema", links: [system.overview] },
      {
        title: "Transporto operacijos",
        links: [system.orders, system.planning, system.fleet, system.drivers, system.repairs],
      },
      { title: "Verslo valdymas", links: [system.finance, system.clients, system.integrations] },
    ],
  },
  { label: "Sprendimai", columns: [{ title: "Sprendimai", links: solutions }] },
  { label: "AI", columns: [{ title: "AI", links: ai }] },
  { label: "Paslaugos", columns: [{ title: "Paslaugos", links: services }] },
  { label: "Apie mus", columns: [{ title: "Apie mus", links: company }] },
  pricing,
];

export const footerColumns: { title: string; links: LinkRef[] }[] = [
  { title: "Sistema", links: Object.values(system) },
  { title: "Sprendimai ir AI", links: [...solutions, ...ai] },
  { title: "Paslaugos", links: [...services, pricing] },
  { title: "Įmonė", links: [...company, { label: "LinkedIn", href: contacts.linkedin }] },
];

export const footerText =
  "Transporto valdymo sistema, automatizavimas ir specialistų pagalba vežėjams bei ekspeditoriams.";
