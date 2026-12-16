import React from "react";
import FeatureCard from "@site/src/components/Layout/FeatureCard";
import Grid from "@site/src/components/Layout/Grid";
import { parseMarkdownLikeText } from "@site/src/utils/textUtils";
import { TYPE_DEFINITIONS } from "@site/src/data/stablecoins";
import styles from "./styles.module.css";

/**
 * "The three types of stablecoins" (Figma 917:12659): one numbered
 * Card / Feature per stablecoin type, in a three-column Grid.
 */
export default function ThreeTypesGrid() {
  return (
    <Grid as="ul" minItemWidth="300px" fit className={styles.grid}>
      {TYPE_DEFINITIONS.map((type, index) => (
        <li key={type.id} className={styles.item}>
          <FeatureCard
            eyebrow={type.eyebrow}
            number={String(index + 1).padStart(2, "0")}
            title={type.title}
            bodyTone="primary"
            className={styles.card}
          >
            {parseMarkdownLikeText(type.body)}
          </FeatureCard>
        </li>
      ))}
    </Grid>
  );
}
