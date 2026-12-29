import type { ButtonAction } from "@/content/types";
import styles from "./ui.module.css";

export function buttonClass(variant: ButtonAction["variant"], size: "medium" | "large" = "large", extra = "") {
  return [styles.button, styles[variant], size === "medium" && styles.medium, extra].filter(Boolean).join(" ");
}
