import Image from "next/image";
import { chatExample, integrationMap, scanExample } from "@/content/special";
import type { ImageRef } from "@/content/types";
import { Icon } from "@/components/ui/Icon";
import styles from "./examples.module.css";

const LogoImage = ({ logo }: { logo: ImageRef }) => (
  <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} quality={85} loading="eager" />
);

export function IntegrationMap() {
  const { gps, accounting } = integrationMap;
  return (
    <div className={styles.map}>
      <div className={styles.mapCard} data-tone="white">
        <p>{gps.title}</p>
        <ul className={styles.gpsLogos}>
          {gps.logos.map((logo) => (
            <li key={logo.alt}>
              <LogoImage logo={logo} />
            </li>
          ))}
        </ul>
        <div className={styles.mapExtra}>
          <span>{gps.onDemand}</span>
          <LogoImage logo={gps.onDemandLogo} />
        </div>
      </div>
      <p className={styles.flow}>
        <span className={styles.arrows}>
          <Icon name="arrow" />
          <Icon name="arrow" />
        </span>
        {integrationMap.gpsFlow}
      </p>
      <div className={styles.mapSystem}>
        <Image src="/logo-tms-globe.svg" alt="TMS Globe" width={254} height={50} unoptimized loading="eager" />
        <p>{integrationMap.system}</p>
      </div>
      <p className={styles.flow}>
        <span className={styles.arrows}>
          <Icon name="arrow" />
        </span>
        {integrationMap.accountingFlow}
      </p>
      <div className={styles.mapCard} data-tone="white">
        <p>{accounting.title}</p>
        <ul className={styles.accountingLogos}>
          {accounting.logos.map((logo) => (
            <li key={logo.alt}>
              <LogoImage logo={logo} />
            </li>
          ))}
          <li className={styles.textLogo}>{accounting.textLogo}</li>
        </ul>
        <div className={styles.mapExtra}>
          <span>{accounting.exportTitle}</span>
          <LogoImage logo={accounting.exportLogo} />
        </div>
      </div>
    </div>
  );
}

export function ScanExample() {
  const { source, fields, caption } = scanExample;
  return (
    <figure className={styles.figure}>
      <div className={styles.scan}>
        <div className={styles.card} data-tone="white">
          <p className={styles.cardTitle}>
            <Icon name="mail" />
            {source.title}
          </p>
          <p className={styles.small}>{source.intro}</p>
          {source.marked.map((line) => (
            <p key={line} className={styles.mark}>
              {line}
            </p>
          ))}
        </div>
        <div className={styles.card} data-tone="white">
          <p className={styles.cardTitle}>
            <Icon name="orders" />
            {fields.title}
          </p>
          <dl className={styles.fields}>
            {fields.rows.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
                <Icon name="check" size={16} />
              </div>
            ))}
            <div data-manual>
              <dt>{fields.manual.label}</dt>
              <dd>{fields.manual.value}</dd>
            </div>
          </dl>
        </div>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function ChatExample() {
  return (
    <figure className={styles.figure}>
      <div className={`${styles.card} ${styles.chat}`} data-tone="white">
        <p className={styles.cardTitle}>
          <Icon name="message" />
          {chatExample.title}
        </p>
        <p className={styles.bubble}>{chatExample.question}</p>
        <table>
          <caption className="sr-only">Vėluojantys mokėjimai</caption>
          <tbody>
            {chatExample.rows.map(([client, count, sum]) => (
              <tr key={client}>
                <th scope="row">{client}</th>
                <td>{count}</td>
                <td>{sum}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className={styles.small}>{chatExample.source}</p>
      </div>
      <figcaption>{chatExample.caption}</figcaption>
    </figure>
  );
}
