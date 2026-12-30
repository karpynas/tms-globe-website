import type { IconName } from "@/components/ui/icons";

/** Iššokantys langai (formos). */
export type DialogId = "demo" | "needs" | "trial" | "consultation";

/** Nuoroda į puslapį arba lango atidarymas. */
export type Action = { label: string } & ({ href: string; dialog?: never } | { dialog: DialogId; href?: never });
export type ButtonAction = Action & { variant: "primary" | "secondary" };
export type LinkRef = { label: string; href: string };

export type Tone = "white" | "gray" | "blue" | "dark" | "gradient";

export type ImageRef = { src: string; alt: string; width: number; height: number };
export type VideoRef = { id: string; title: string; caption?: string };

/** Judančio sistemos vaizdo aprašas ir žingsnių paaiškinimai. */
export type SceneText = { label: string; steps: { name: string; text: string }[]; note?: string };

/** Galimos AI eigos schema: dokumentas, užsakymas, planas ir reiso rezultatas. */
export type AiFlowText = {
  label: string;
  document: { title: string; lines: [string, string, string] };
  order: { title: string; rows: [string, string, string]; check: string };
  plan: { title: string; trip: string };
  analysis: { title: string; rows: [string, string, string] };
  note: string;
  /** Judesio stabdymo mygtukas ekrano skaitytuvui. */
  pause: string;
};

export type ProcessSceneName = "order" | "plan" | "drive" | "documents" | "invoice" | "profit";

export type Media =
  /** phone – telefone rodoma priartinta ekrano dalis: viso vaizdo plotis, matomos dalies aukštis ir poslinkis iš kairės, px. */
  | ({ kind: "image"; caption?: string; bleed?: boolean; phone?: { width: number; height: number; x?: number } } & ImageRef)
  | ({ kind: "video" } & VideoRef)
  /** Nuotrauka su sistemos ekrano iškarpa kampe. */
  | ({ kind: "photoScreen"; screen: ImageRef; side?: "left" | "right"; caption?: string } & ImageRef)
  | { kind: "chain"; items: { icon: IconName; title: string; text: string }[]; caption?: string }
  | { kind: "aiFlow"; flow: AiFlowText }
  | { kind: "calculator" }
  | { kind: "integrationMap" }
  | { kind: "processScene"; name: ProcessSceneName; scene: SceneText }
  | { kind: "repairScene"; scene: SceneText }
  | { kind: "scanScene"; scene: SceneText }
  | { kind: "systemsScene"; scene: SceneText }
  | { kind: "chatScene"; scene: SceneText };

export type Card = {
  icon?: IconName;
  tag?: string;
  title: string;
  text?: string;
  points?: string[];
  link?: LinkRef;
  button?: ButtonAction;
};

type Heading = { title: string; lead?: string };
type Toned = { tone: Tone };

export type HeroSection = {
  type: "hero";
  breadcrumbs: { label: string; href?: string }[];
  badge?: string;
  title: string;
  size: number;
  lead?: string;
  actions?: ButtonAction[];
  contacts?: (LinkRef & { icon: IconName })[];
  media?: Media;
};
export type SplitSection = { type: "split"; title: string; paragraphs: string[]; link?: LinkRef } & Toned;
export type TableSection = {
  type: "table";
  id?: string;
  columns: string[];
  /** Stulpelių pločių santykis. */
  widths?: number[];
  rows: { title: string; sub?: string; href?: string; cells: (string | LinkRef)[] }[];
  note?: string;
} & Heading & Toned;
export type CardsSection = {
  type: "cards";
  id?: string;
  items: Card[];
  columns: number;
  size?: "large" | "line";
  note?: string;
  footnote?: string;
  details?: { title: string; items: Card[] };
} & Heading & Toned;
export type ColumnsSection = { type: "columns"; items: Card[] } & Heading & Toned;
export type StepsSection = {
  type: "steps";
  items: { title: string; text: string }[];
  image?: ImageRef & { caption?: string };
  link?: LinkRef;
  note?: string;
  footnote?: string;
} & Heading & Toned;
export type StatusesSection = {
  type: "statuses";
  statuses: { label: string; color: string; light?: boolean }[];
  image: ImageRef & { caption?: string };
} & Heading & Toned;
export type RowsSection = {
  type: "rows";
  id?: string;
  items: { title: string; text?: string; link?: LinkRef; logos?: (ImageRef | string)[] }[];
} & Heading & Toned;
export type MediaSection = {
  type: "media";
  id?: string;
  title: string;
  paragraphs: string[];
  points?: string[];
  note?: string;
  extra?: { title: string; text: string };
  link?: LinkRef;
  media: Media;
  mediaWidth: number;
  reverse?: boolean;
} & Toned;
export type VideoPickerSection = { type: "videoPicker"; id?: string; items: DemoVideo[] } & Heading & Toned;
export type QuoteSection = { type: "quote"; quote: string; name: string; company: string; link: LinkRef } & Toned;
export type FlowSection = { type: "flow"; items: { title: string; text: string; accent?: boolean }[] } & Heading & Toned;
export type ProcessMapSection = {
  type: "processMap";
  id?: string;
  lanes: string[];
  /** lane – srities numeris nuo 0. Kiti požymiai – apie ryšį su kitu žingsniu: wait – laukiama, returns – darbas grįžta patikslinti,
      mark – paaiškinimo numeris nuo 1. */
  steps: { lane: number; text: string; wait?: boolean; returns?: boolean; mark?: number }[];
  findings: { title: string; text: string }[];
  note: string;
} & Heading & Toned;
/** Ciklo žingsniai – šeši: trys viršuje, trys apačioje. decision – žmogaus sprendimas prie šio žingsnio. */
export type CycleSection = {
  type: "cycle";
  id?: string;
  steps: { title: string; text: string; decision?: string }[];
  note: string;
} & Heading & Toned;
/** groups – kas jau veikia ir kas kuriama individualiai; desk – vienos situacijos pavyzdys: done – kas įvyksta savaime,
    options – siūlomi sprendimai, pirmasis pažymėtas. */
export type AssistSection = {
  type: "assist";
  id?: string;
  groups: { title: string; items: string[] }[];
  desk: {
    label: string;
    tag: string;
    doneTitle: string;
    done: string[];
    askTitle: string;
    ask: string;
    options: { title: string; text: string }[];
  };
  note: string;
  link: LinkRef;
} & Heading & Toned;
export type QuestionsSection = {
  type: "questions";
  groups: { title: string; items: string[] }[];
  note: string;
} & Heading & Toned;
export type TeamSection = {
  type: "team";
  /** initials rodomi, kol nėra nuotraukos. */
  people: { name: string; role: string; text: string; image?: ImageRef; initials?: string }[];
} & Heading & Toned;
export type FaqSection = {
  type: "faq";
  title: string;
  items: { question: string; answer: string }[];
  link?: LinkRef;
};
export type RelatedSection = { type: "related"; title: string; items: { title: string; text: string; href: string }[] };
export type CtaSection = { type: "cta"; title: string; lead?: string; actions: ButtonAction[] };

export type DemoVideo = VideoRef & { duration: string; text: string; link?: LinkRef };
export type DemoListSection = {
  type: "demoList";
  featured: DemoVideo;
  groups: { title: string; text: string; items: DemoVideo[] }[];
};

export type ArticleHeroSection = {
  type: "articleHero";
  /** Pirmoji paskelbimo data (MMMM-MM-DD). */
  published?: string;
  breadcrumbs: { label: string; href?: string }[];
  meta: string;
  title: string;
  lead: string;
  author: { initials: string; name: string; role: string };
};
export type ArticleBlock =
  | { type: "paragraph" | "note"; text: string }
  | { type: "list"; marker: "dash" | "check"; items: string[] }
  | { type: "definitions"; rows: string[][] }
  | { type: "calculation"; rows: { label: string; value: string; strong?: boolean }[] }
  | { type: "steps"; items: { title: string; text: string }[] }
  | { type: "callout"; title: string; text: string }
  | { type: "image"; image: ImageRef; caption?: string }
  | ({ type: "video" } & VideoRef)
  | ({ type: "link" } & LinkRef);
/** Teisinis tekstas. */
export type LegalSection = { type: "legal"; sections: { title: string; blocks: ArticleBlock[] }[] };
export type ArticleSection = {
  type: "article";
  image: ImageRef;
  toc: string[];
  product: { tag: string; title: string; text: string; href: string };
  sections: { title: string; blocks: ArticleBlock[] }[];
};

export type KnowledgeSection = {
  type: "knowledge";
  /** items – naujausios galimybės, dated – ankstesnės naujienos su pirmine paskelbimo data (MMMM-MM-DD). */
  news: Heading & {
    items: { icon: IconName; title: string; text: string; tag: string; href: string }[];
    dated: { date: string; title: string; text: string; link: LinkRef }[];
  };
  articles: Heading & { items: { image: ImageRef; meta: string; title: string; text: string; href: string }[] };
  market: Heading & {
    items: { date: string; title: string; text: string; todoTitle: string; todo: string; source: LinkRef }[];
    note: string;
  };
  /** picks – rodomų vaizdo įrašų numeriai iš demonstracijų puslapio. */
  demos: Heading & { picks: string[]; link: LinkRef };
};

export type Section =
  | LegalSection
  | HeroSection | SplitSection | TableSection | CardsSection | ColumnsSection | StepsSection | StatusesSection
  | RowsSection | MediaSection | VideoPickerSection | QuoteSection | FlowSection | QuestionsSection | ProcessMapSection | CycleSection | AssistSection
  | TeamSection | FaqSection | RelatedSection | CtaSection | DemoListSection | ArticleHeroSection | ArticleSection
  | KnowledgeSection;

export type PageMeta = { path: string; title: string; description: string };
/** service – paslaugos pavadinimas struktūrizuotiems duomenims. */
export type Page = PageMeta & { service?: string; sections: Section[] };

export type HomeContent = {
  hero: { title: string; lead: string; actions: ButtonAction[]; scene: SceneText; association: string };
  clients: { title: string };
  audience: Heading & { items: { icon: IconName; title: string; text: string; href: string }[] };
  process: Heading & {
    link: LinkRef;
    steps: { icon: IconName; title: string; text: string; link: LinkRef; media: { name: ProcessSceneName; scene: SceneText } }[];
    moreTitle: string;
    more: LinkRef[];
  };
  integrations: Heading & { link: LinkRef; listLabel: string; items: Integration[] };
  ai: Heading & {
    link: LinkRef;
    order: AiCard & { window: OrderWindowText };
    analytics: AiCard & { window: ChatWindowText };
  };
  services: Heading & { actions: ButtonAction[]; items: { title: string; text: string; href: string }[] };
  testimonials: Heading & { items: { quote: string; name: string; company: string }[] };
  /** Trys eilutės. tag – laisvas tekstas: straipsnio tema arba rūšis, pvz., „Produkto naujiena“, „Patarimas“, „Rinkos aktualija“. */
  news: Heading & { link: LinkRef; items: { tag: string; title: string; href: string }[] };
  start: { title: string; pricingLink: LinkRef; options: { text: string; action: ButtonAction }[] };
};
type AiCard = { title: string; text: string; link: LinkRef };

/** Pagrindinio puslapio AI kortelių langai. */
export type OrderWindowText = {
  label: string;
  title: string;
  tabs: string[];
  document: { title: string; lines: string[][] };
  form: { title: string; fields: string[][]; confirm: string };
};
export type ChatWindowText = {
  label: string;
  title: string;
  question: string;
  answer: string;
  columns: string[];
  rows: string[][];
  source: string;
  placeholder: string;
};

/** Sistema pagrindinio puslapio logotipų juostoje; be logotipo rodomas pavadinimas. */
export type Integration = {
  name: string;
  status: string;
  logo?: { src: string; width: number; height: number };
  showName?: boolean;
};
