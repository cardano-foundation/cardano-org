import React from "react";
import clsx from "clsx";
import { getHeading } from "@site/src/utils/heading";
import StatHighlightCard from "@site/src/components/Layout/StatHighlightCard";
import styles from "./styles.module.css";

/**
 * Section with a title and a grid of headline figures: the first item as a
 * large StatHighlightCard, the next ones as small cards stacked beside it.
 * Below 996px all cards stack in one column.
 *
 * @param {object} props
 * @param {React.ReactNode} props.title Section title, for example "Measured in the open.".
 * @param {Array<{value: React.ReactNode, description: React.ReactNode, tag?: React.ReactNode, art?: string}>} props.items
 *   The figures in order, usually three. Values and texts come translated from the caller.
 * @param {number} [props.headingLevel=2] Heading level of the title, 1 to 6. The look stays the same.
 * @param {string} [props.theme="auto"] Theme of the cards: "auto" follows the site theme, "dark" keeps Obsidian cards in both themes.
 * @param {string} [props.className] Extra class on the section.
 */
export default function StatsBlock({ title, items = [], headingLevel = 2, theme = "auto", className }) {
  const { Tag } = getHeading(headingLevel, 2);
  const [first, ...rest] = items;
  return (
    <section className={clsx(styles.block, className)}>
      <Tag className={styles.title}>{title}</Tag>
      {first && (
        <div className={clsx(styles.cards, rest.length === 0 && styles.single)}>
          <StatHighlightCard size="large" theme={theme} className={styles.large} {...first} />
          {rest.length > 0 && (
            <div className={styles.side}>
              {rest.map((item, index) => (
                <StatHighlightCard key={index} size="small" theme={theme} {...item} />
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
