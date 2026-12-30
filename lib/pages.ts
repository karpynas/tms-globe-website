import type { Page, PageMeta } from "@/content/types";
import { homeMeta } from "@/content/pages/home";
import { page as tmsSistema } from "@/content/pages/tms-sistema";
import { page as uzsakymuValdymas } from "@/content/pages/uzsakymu-valdymas";
import { page as transportoPlanavimas } from "@/content/pages/transporto-planavimas";
import { page as transportoParkoValdymas } from "@/content/pages/transporto-parko-valdymas";
import { page as remontuValdymas } from "@/content/pages/remontu-valdymas";
import { page as vairuotojuValdymas } from "@/content/pages/vairuotoju-valdymas";
import { page as finansaiIrPelningumas } from "@/content/pages/finansai-ir-pelningumas";
import { page as klientaiIrDokumentai } from "@/content/pages/klientai-ir-dokumentai";
import { page as integracijos } from "@/content/pages/integracijos";
import { page as vezejams } from "@/content/pages/vezejams";
import { page as ekspeditoriams } from "@/content/pages/ekspeditoriams";
import { page as ai } from "@/content/pages/ai";
import { page as aiUzsakymuNuskaitymas } from "@/content/pages/ai-uzsakymu-nuskaitymas";
import { page as aiMcp } from "@/content/pages/ai-mcp";
import { page as paslaugos } from "@/content/pages/paslaugos";
import { page as procesuAnalize } from "@/content/pages/procesu-analize";
import { page as diegimas } from "@/content/pages/diegimas";
import { page as apieMus } from "@/content/pages/apie-mus";
import { page as kainodara } from "@/content/pages/kainodara";
import { page as kontaktai } from "@/content/pages/kontaktai";
import { page as ziniuCentras } from "@/content/pages/ziniu-centras";
import { page as straipsnisAutomatizavimas } from "@/content/pages/straipsnis-automatizavimas";
import { page as straipsnisPlanavimas } from "@/content/pages/straipsnis-planavimas";
import { page as straipsnisSkaitmenizavimas } from "@/content/pages/straipsnis-skaitmenizavimas";
import { page as straipsnisRemontai } from "@/content/pages/straipsnis-remontai";
import { page as straipsnisPelningumas } from "@/content/pages/straipsnis-pelningumas";
import { page as privatumoPolitika } from "@/content/pages/privatumo-politika";
import { page as demonstracijos } from "@/content/pages/demonstracijos";

/** Visi vidiniai puslapiai. Naujas puslapis: sukurkite failą content/pages ir įtraukite jį čia. */
export const pages: Page[] = [
  tmsSistema,
  uzsakymuValdymas,
  transportoPlanavimas,
  transportoParkoValdymas,
  remontuValdymas,
  vairuotojuValdymas,
  finansaiIrPelningumas,
  klientaiIrDokumentai,
  integracijos,
  vezejams,
  ekspeditoriams,
  ai,
  aiUzsakymuNuskaitymas,
  aiMcp,
  paslaugos,
  procesuAnalize,
  diegimas,
  apieMus,
  kainodara,
  kontaktai,
  ziniuCentras,
  straipsnisAutomatizavimas,
  straipsnisPlanavimas,
  straipsnisSkaitmenizavimas,
  straipsnisRemontai,
  straipsnisPelningumas,
  demonstracijos,
  privatumoPolitika,
];

export const allPages: PageMeta[] = [homeMeta, ...pages];

const byPath = new Map(pages.map((page) => [page.path, page]));
export const findPage = (path: string) => byPath.get(path);

export const isArticle = (path: string) => /^\/lt\/ziniu-centras\/.+/.test(path);
