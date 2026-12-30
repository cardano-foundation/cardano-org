import React from "react";
import clsx from "clsx";
import GradientArt from "@site/src/components/Layout/GradientArt";
import styles from "./styles.module.css";

/**
 * Headline figure on a bordered card with gradient artwork: a tag, one line
 * of context, and a very large value at the bottom. Two sizes, made to sit
 * together in a StatsBlock: one large card next to two small ones. Below
 * 996px both sizes become the same compact card.
 *
 * @param {object} props
 * @param {React.ReactNode} props.value The formatted figure, for example "123M+".
 * @param {React.ReactNode} props.description What the figure counts, one short sentence.
 * @param {React.ReactNode} [props.tag] Short label in a pill above the description.
 * @param {string} [props.size="large"] "large" or "small".
 * @param {string} [props.art] Gradient Art composition ("01", "02", "04", or "05"), or "none". Defaults to "05" on large and "01" on small cards.
 * @param {string} [props.theme="auto"] "auto" follows the site theme; "dark" keeps the Obsidian card in both themes, for example on the cream home page.
 * @param {string} [props.className] Extra class on the card.
 */
export default function StatHighlightCard({ value, description, tag, size = "large", art, theme = "auto", className }) {
  const isSmall = size === "small";
  const isDark = theme === "dark";
  const artName = art || (isSmall ? "01" : "05");
  return (
    <div className={clsx(styles.card, isSmall ? styles.small : styles.large, isDark && styles.dark, className)}>
      {artName !== "none" && (
        <GradientArt
          art={artName}
          background={isDark ? "dark" : "auto"}
          surface="page"
          clip={false}
          className={styles.art}
        />
      )}
      <div className={styles.top}>
        {tag && <span className={styles.tag}>{tag}</span>}
        <p className={styles.description}>{description}</p>
      </div>
      <p className={styles.value}>{value}</p>
    </div>
  );
}
