import type { ProcessMapSection } from "@/content/types";
import { T } from "@/lib/i18n/client";
import { Section, SectionHeading } from "./Section";
import styles from "./process.module.css";

type Point = readonly [x: number, y: number];
/** Vertikalios eigos (siauresniems ekranams) matai taškais. */
const column = 32;
const inset = 18;
const row = 68;

const middle = ([x1, y1]: Point, [x2, y2]: Point): Point => [(x1 + x2) / 2, (y1 + y2) / 2];
/** Jungtis – lygi S formos linija, grįžtantis ryšys – lankas pro vidinį kampą. */
const link = ([x1, y1]: Point, [x2, y2]: Point) => `M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`;
const linkDown = ([x1, y1]: Point, [x2, y2]: Point) => `M${x1} ${y1}C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}`;
const back = ([x1, y1]: Point, [cx, cy]: Point, [x2, y2]: Point) => `M${x2} ${y2}Q${cx} ${cy} ${x1} ${y1}`;
const backMiddle = (a: Point, c: Point, b: Point): Point => [(a[0] + 2 * c[0] + b[0]) / 4, (a[1] + 2 * c[1] + b[1]) / 4];

/** Darbo eigos schema: viena linija per įmonės sritis, punktyras – laukimas, plonas lankas – grįžtantis patikslinimas. */
export function ProcessMap({ section }: { section: ProcessMapSection }) {
  const { lanes, steps, findings } = section;
  const wide = steps.map((step, i): Point => [2 + (i * 96) / (steps.length - 1), ((step.lane + 0.5) * 100) / lanes.length]);
  const tall = steps.map((step, i): Point => [inset + step.lane * column, (i + 0.5) * row]);
  const links = steps.slice(1).map((_, i) => {
    const corner: Point = [wide[i][0], wide[i + 1][1]];
    const cornerDown: Point = [tall[i + 1][0], tall[i][1]];
    return {
      ...steps[i],
      wide: link(wide[i], wide[i + 1]),
      tall: linkDown(tall[i], tall[i + 1]),
      wideBack: back(wide[i], corner, wide[i + 1]),
      tallBack: back(tall[i], cornerDown, tall[i + 1]),
      markWide: steps[i].returns ? backMiddle(wide[i], corner, wide[i + 1]) : middle(wide[i], wide[i + 1]),
      markTall: steps[i].returns ? backMiddle(tall[i], cornerDown, tall[i + 1]) : middle(tall[i], tall[i + 1]),
    };
  });
  const width = inset * 2 + (lanes.length - 1) * column;
  const lines = (view: "wide" | "tall") => (
    <>
      {links.map((item) => <path key={item.text} data-wait={item.wait ? "" : undefined} d={item[view]} vectorEffect="non-scaling-stroke" />)}
      {links.map((item) => item.returns && <path key={item.text} className={styles.back} d={item[`${view}Back`]} vectorEffect="non-scaling-stroke" />)}
    </>
  );
  return (
    <Section tone={section.tone} id={section.id}>
      <SectionHeading title={section.title} lead={section.lead} />
      <div className={styles.block}>
        <div className={styles.panel}>
          <div className={styles.map} style={{ "--lanes": lanes.length, "--tall": `${steps.length * row}px`, "--labels": `${width + 14}px` } as React.CSSProperties}>
            <div className={styles.lanes} aria-hidden="true">
              {lanes.map((lane) => <p key={lane}><span>{lane}</span></p>)}
            </div>
            <div className={styles.chart}>
              <svg className={styles.wide} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{lines("wide")}</svg>
              <svg className={styles.tall} width={width} height={steps.length * row} viewBox={`0 0 ${width} ${steps.length * row}`} aria-hidden="true">
                {lanes.map((lane, i) => <line key={lane} x1={inset + i * column} x2={inset + i * column} y1="0" y2="100%" />)}
                {lines("tall")}
              </svg>
              <ol className={styles.steps}>
                {steps.map((step, i) => (
                  <li
                    key={step.text}
                    data-below={steps[i + 1]?.lane < step.lane ? "" : undefined}
                    data-last={i === steps.length - 1 ? "" : undefined}
                    style={{ "--x": `${wide[i][0]}%`, "--y": `${wide[i][1]}%`, "--tx": `${tall[i][0]}px`, "--ty": `${tall[i][1]}px` } as React.CSSProperties}
                  >
                    <span>{step.text}<small>{lanes[step.lane]}</small></span>
                  </li>
                ))}
              </ol>
              {links.map((item) => item.mark && (
                <b
                  key={item.text}
                  className={styles.mark}
                  data-mark={item.mark}
                  aria-hidden="true"
                  style={{ "--x": `${item.markWide[0]}%`, "--y": `${item.markWide[1]}%`, "--tx": `${item.markTall[0]}px`, "--ty": `${item.markTall[1]}px` } as React.CSSProperties}
                >
                  {item.mark}
                </b>
              ))}
            </div>
          </div>
          <ul className={styles.legend} aria-hidden="true">
            <li><T text="Darbas" /></li>
            <li data-kind="wait"><T text="Laukimas" /></li>
            <li data-kind="back"><T text="Grįžtantys klausimai" /></li>
          </ul>
        </div>
        <ol className={styles.findings}>
          {findings.map((finding, i) => (
            <li key={finding.title}>
              <b aria-hidden="true">{i + 1}</b>
              <h3>{finding.title}</h3>
              <p>{finding.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <p className={styles.note}>{section.note}</p>
    </Section>
  );
}
