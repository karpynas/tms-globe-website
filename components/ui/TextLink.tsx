import type { LinkRef } from "@/content/types";
import { Icon } from "./Icon";
import { SmartLink } from "./SmartLink";
import styles from "./ui.module.css";

export function TextLink({ link, arrow = true, className = "" }: { link: LinkRef; arrow?: boolean; className?: string }) {
  return (
    <SmartLink href={link.href} className={`${styles.link} ${className}`}>
      {link.label}
      {arrow && <Icon name="arrow" />}
    </SmartLink>
  );
}
