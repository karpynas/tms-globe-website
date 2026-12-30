"use client";

import Image from "next/image";
import { integrationMap } from "@/content/special";
import type { ImageRef } from "@/content/types";
import { useI18n } from "@/lib/i18n/client";
import { Icon } from "@/components/ui/Icon";
import styles from "./examples.module.css";

const LogoImage = ({ logo }: { logo: ImageRef }) => (
  <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} quality={85} loading="eager" />
);

export function IntegrationMap() {
  const map = useI18n().content(integrationMap);
  const { gps, accounting } = map;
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
        {map.gpsFlow}
      </p>
      <div className={styles.mapSystem}>
        <Image src="/logo-tms-globe.svg" alt="TMS Globe" width={254} height={50} unoptimized loading="eager" />
        <p>{map.system}</p>
      </div>
      <p className={styles.flow}>
        <span className={styles.arrows}>
          <Icon name="arrow" />
        </span>
        {map.accountingFlow}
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
