import React from "react";
import ProofPointsList from "@site/src/components/Layout/ProofPointsList";
import { WHY_CARDANO_REASONS } from "@site/src/data/stablecoins";

const POINTS = WHY_CARDANO_REASONS.map((reason) => ({
  key: reason.id,
  title: reason.title,
  text: reason.body,
}));

/**
 * The four "Why Cardano" reasons (Figma "Why Cardano / Row", 699:3701) as a
 * ProofPointsList with rowLayout="columns": number and title on the left,
 * text on the right, a rule above each row. Phones get the stacked rows of
 * Mobile / Step / Numbered.
 */
export default function WhyCardanoGrid() {
  return <ProofPointsList points={POINTS} rowLayout="columns" headingLevel={3} />;
}
