import React from "react";
import clsx from "clsx";
import Grid from "@site/src/components/Layout/Grid";
import LearnLinkCard from "@site/src/components/Layout/LearnLinkCard";
import styles from "./styles.module.css";

/**
 * Row of link cards of equal width for the "where to go next" links at the end
 * of a page. The cards wrap, and four cards go from one row straight to two
 * rows of two. Each card is a compact LearnLinkCard: an arrow, the
 * label, and an optional number and description.
 *
 * @param {object} props
 * @param {Array<{to: string, label: React.ReactNode, number?: React.ReactNode, description?: React.ReactNode}>} props.items
 *   Cards in order: target, translated label, and optionally a number and a one-line description.
 * @param {string} [props.className] Extra class on the row.
 */
export default function LinkCardRow({ items, className }) {
  return (
    <Grid fit className={clsx(styles.row, className)}>
      {items.map((item) => (
        <LearnLinkCard
          key={item.to}
          to={item.to}
          title={item.label}
          number={item.number}
          description={item.description}
          headingLevel={0}
          compact
        />
      ))}
    </Grid>
  );
}
