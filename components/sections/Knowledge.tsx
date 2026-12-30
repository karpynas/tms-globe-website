"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { KnowledgeSection } from "@/content/types";
import { knowledgeTexts } from "@/content/special";
import { useI18n } from "@/lib/i18n/client";
import { matchesQuery, type SearchItem } from "@/lib/search";
import { Icon } from "@/components/ui/Icon";
import { Picture } from "@/components/ui/Picture";
import { TextLink } from "@/components/ui/TextLink";
import styles from "./knowledge.module.css";

type Props = { section: KnowledgeSection; articles: SearchItem[]; videos: SearchItem[]; demos: SearchItem[] };

const groups = ["news", "articles", "demos", "market"] as const;
type Filter = "all" | (typeof groups)[number];

export function Knowledge({ section, articles, videos, demos }: Props) {
  const { t, content } = useI18n();
  const texts = content(knowledgeTexts);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const { news, market } = section;
  const term = query.trim();

  const found = useMemo(
    () => ({
      articles: articles.filter((item) => matchesQuery(item, term)),
      videos: videos.filter((item) => matchesQuery(item, term)),
    }),
    [articles, videos, term],
  );
  const searching = term.length > 1;
  const show = (group: Filter) => filter === "all" || filter === group;
  const foundImages = new Map(section.articles.items.map((item) => [item.href, item.image]));

  return (
    <div className={styles.knowledge} data-tone="white">
      <div className={styles.toolbar}>
        <div className={styles.filters} role="group" aria-label={t("Temos")}>
          {(["all", ...groups] as const).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={!searching && filter === key}
              onClick={() => {
                setFilter(key);
                setQuery("");
              }}
            >
              {key === "all" ? texts.all : section[key].title}
            </button>
          ))}
        </div>
        <input
          type="search"
          aria-label={t("Ieškoti žinių centre")}
          placeholder={texts.searchPlaceholder}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setFilter("all");
          }}
        />
      </div>

      {searching ? (
        <section className={styles.group} aria-live="polite">
          <div className={styles.resultHead}>
            <h2>{found.articles.length + found.videos.length
                ? t("Rasta pagal „{query}“ – straipsnių: {articles}, vaizdo įrašų: {videos}", { query: term, articles: found.articles.length, videos: found.videos.length })
                : t("Pagal „{query}“ nieko neradome", { query: term })}</h2>
            <button type="button" onClick={() => setQuery("")}>
              {texts.clear}
            </button>
          </div>
          <ul className={styles.articles}>
            {[...found.articles, ...found.videos].map((item) => (
              <li key={`${item.href}-${item.title}`}>
                <Link href={item.href} data-lift>
                  {(item.image ?? foundImages.get(item.href)) && (
                    <Picture image={(item.image ?? foundImages.get(item.href))!} sizes="(max-width: 767px) 100vw, 420px" />
                  )}
                  <span className={styles.articleText}>
                    <span className={styles.meta}>{item.meta}</span>
                    <strong>{item.title}</strong>
                    <span>{item.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <>
          <section className={styles.group} hidden={!show("news")}>
            <GroupHead title={news.title} lead={news.lead} />
            <ul className={styles.news}>
              {news.items.map((item) => (
                <li key={item.title}>
                  <Link href={item.href} data-lift>
                    <Icon name={item.icon} size={28} />
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <span className={styles.newsFoot}>
                      {item.tag}
                      <Icon name="arrow" size={22} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <ul className={styles.dated}>
              {news.dated.map((item) => (
                <li key={item.date}>
                  <time dateTime={item.date}>{item.date}</time>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                  <TextLink link={item.link} />
                </li>
              ))}
            </ul>
          </section>
          <section className={styles.group} hidden={!show("articles")}>
            <GroupHead title={section.articles.title} lead={section.articles.lead} />
            <ul className={styles.articles}>
              {section.articles.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} data-lift>
                    <Picture image={item.image} sizes="(max-width: 767px) 100vw, 420px" />
                    <div className={styles.articleText}>
                      <p className={styles.meta}>{item.meta}</p>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section className={styles.group} hidden={!show("demos")}>
            <GroupHead title={section.demos.title} lead={section.demos.lead} />
            <ul className={styles.articles}>
              {demos.map((item) => (
                <li key={item.title}>
                  <Link href={item.href} data-lift>
                    {item.image && <Picture image={item.image} sizes="(max-width: 767px) 100vw, 420px" />}
                    <div className={styles.articleText}>
                      <p className={styles.meta}>{item.meta}</p>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
            <TextLink link={section.demos.link} />
          </section>
          <section className={`${styles.group} ${styles.marketGroup}`} hidden={!show("market")}>
            <GroupHead title={market.title} lead={market.lead} />
            <ul className={styles.market}>
              {market.items.map((item) => (
                <li key={item.title}>
                  <p className={styles.date}>{item.date}</p>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                  <div>
                    <h4>{item.todoTitle}</h4>
                    <p>{item.todo}</p>
                    <TextLink link={item.source} />
                  </div>
                </li>
              ))}
            </ul>
            <p className={styles.note}>{market.note}</p>
          </section>
        </>
      )}

    </div>
  );
}

const GroupHead = ({ title, lead }: { title: string; lead?: string }) => (
  <div className={styles.groupHead}>
    <h2>{title}</h2>
    {lead && <p>{lead}</p>}
  </div>
);
