import type { AiFlowText } from "@/content/types";
import { Icon } from "@/components/ui/Icon";
import { Shape } from "@/components/scene/Shape";
import styles from "./aiflow.module.css";

/* Gijos jungia dokumentą, užsakymą, planą ir rezultatą. Judesys – vien CSS, be scenarijų: gijomis bėga
   taškas, o pasiektas langas trumpam paryškėja. Išjungus animacijas lieka visas vaizdas. */
const wide = {
  viewBox: "0 0 620 500",
  paths: [
    "M168 72C230 72 240 106 290 106",
    "M112 120C200 120 236 138 290 138",
    "M122 168C210 168 236 170 290 170",
    "M452 240C452 300 300 292 300 352",
    "M356 374C372 374 372 396 384 396",
  ],
  ends: [[290, 106], [290, 138], [290, 170], [300, 352], [384, 396]],
};
const compact = {
  viewBox: "0 0 340 548",
  paths: [
    "M144 46C230 46 236 84 236 124",
    "M250 282C250 340 190 334 190 386",
    "M270 402C284 402 288 402 288 412",
  ],
  ends: [[236, 124], [190, 386], [288, 410]],
};

function Threads({ map, className }: { map: typeof wide; className: string }) {
  return (
    <svg className={`${styles.threads} ${className}`} viewBox={map.viewBox} aria-hidden="true">
      {map.paths.map((d, i) => (
        <g key={d} data-step={map.paths.length - i}>
          <path d={d} />
          <path className={styles.pulse} d={d} pathLength="100" />
          <circle cx={map.ends[i][0]} cy={map.ends[i][1]} r="4" />
        </g>
      ))}
    </svg>
  );
}

export function AiFlow({ flow }: { flow: AiFlowText }) {
  const { document, order, plan, analysis } = flow;
  return (
    <figure className={styles.figure}>
      <div className={styles.stage} role="img" aria-label={flow.label}>
        <div className={styles.scene} aria-hidden="true">
          <div className={`${styles.card} ${styles.document}`}>
            <p>{document.title}</p>
            <i data-width="70" />
            <mark>{document.lines[0]}</mark>
            <i data-width="92" />
            <mark>{document.lines[1]}</mark>
            <i data-width="58" />
            <mark>{document.lines[2]}</mark>
          </div>

          <div className={`${styles.card} ${styles.order}`}>
            <p><Icon name="orders" size={18} />{order.title}</p>
            <dl>
              {order.rows.map((row, i) => (
                <div key={row}>
                  <dt>{row}</dt>
                  <dd>{document.lines[i]}</dd>
                </div>
              ))}
            </dl>
            <p className={styles.check}><Icon name="check" size={13} />{order.check}</p>
          </div>

          <div className={`${styles.card} ${styles.plan}`}>
            <p><Icon name="planning" size={18} />{plan.title}</p>
            <div className={styles.lanes}>
              <div><Icon name="fleet" size={16} /><span><b data-from="1" data-to="4" /><b data-from="5" data-to="8" /></span></div>
              <div><Icon name="fleet" size={16} /><span><b data-from="1" data-to="3" /><b data-new="">{plan.trip}</b></span></div>
              <div><Icon name="fleet" size={16} /><span><b data-from="2" data-to="6" /></span></div>
            </div>
          </div>

          <div className={`${styles.card} ${styles.analysis}`}>
            <p><Icon name="profit" size={17} />{analysis.title}</p>
            {analysis.rows.map((row, i) => (
              <div key={row} data-row={i}>
                <span>{row}</span>
                <i />
              </div>
            ))}
          </div>

          <Threads className={styles.wide} map={wide} />
          <Threads className={styles.compact} map={compact} />
        </div>
      </div>
      <figcaption>
        {flow.note}
        <label className={styles.toggle}>
          <input type="checkbox" className="sr-only" />
          <Shape name="pause" size={16} />
          <Shape name="play" size={16} />
          <span className="sr-only">{flow.pause}</span>
        </label>
      </figcaption>
    </figure>
  );
}
