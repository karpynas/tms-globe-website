import type { Section } from "@/content/types";
import type { I18n } from "@/lib/i18n/core";
import { articleSearchItems, pickVideos, videoSearchItems } from "@/lib/knowledge";
import { Article, Legal } from "./Article";
import { Cards, MediaRow } from "./cards";
import {
  Columns, Cta, Faq, Flow, Questions, Quote, Related, Rows, Split, Statuses, Steps, Table, Team,
} from "./content";
import { DemoList } from "./Demos";
import { ArticleHero, Hero } from "./Hero";
import { Assist } from "./Assist";
import { CycleMap } from "./CycleMap";
import { Knowledge } from "./Knowledge";
import { ProcessMap } from "./ProcessMap";
import { Section as SectionShell, SectionHeading } from "./Section";
import { VideoPicker } from "./VideoPicker";

/** Pagal turinio tipą parenka bendrą sekcijos komponentą. */
function SectionView({ section, i18n }: { section: Section; i18n: I18n }) {
  switch (section.type) {
    case "hero": return <Hero section={section} />;
    case "articleHero": return <ArticleHero section={section} />;
    case "article": return <Article section={section} />;
    case "split": return <Split section={section} />;
    case "table": return <Table section={section} />;
    case "cards": return <Cards section={section} />;
    case "columns": return <Columns section={section} />;
    case "steps": return <Steps section={section} />;
    case "statuses": return <Statuses section={section} />;
    case "rows": return <Rows section={section} />;
    case "media": return <MediaRow section={section} />;
    case "videoPicker":
      return (
        <SectionShell tone={section.tone} id={section.id}>
          <SectionHeading title={section.title} lead={section.lead} />
          <VideoPicker items={section.items} />
        </SectionShell>
      );
    case "quote": return <Quote section={section} />;
    case "flow": return <Flow section={section} />;
    case "questions": return <Questions section={section} />;
    case "assist": return <Assist section={section} />;
    case "cycle": return <CycleMap section={section} />;
    case "processMap": return <ProcessMap section={section} />;
    case "team": return <Team section={section} />;
    case "legal": return <Legal section={section} />;
    case "faq": return <Faq section={section} />;
    case "related": return <Related section={section} />;
    case "cta": return <Cta section={section} />;
    case "demoList": return <DemoList section={section} />;
    case "knowledge":
      return <Knowledge section={section} articles={articleSearchItems(i18n)} videos={videoSearchItems(i18n)} demos={pickVideos(section.demos.picks, i18n)} />;
  }
}

export function PageSections({ sections, i18n }: { sections: Section[]; i18n: I18n }) {
  return sections.map((section, index) => <SectionView key={index} section={section} i18n={i18n} />);
}
