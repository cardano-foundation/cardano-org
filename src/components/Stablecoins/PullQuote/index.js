import React from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import HighlightCallout from "@site/src/components/Layout/HighlightCallout";
import styles from "./styles.module.css";

// The six discs of the Figma art (917:16490), each 151px, by center point
// in the 560px card. Their look is in the stylesheet.
const DISCS = ["purple", "inverse", "glow", "brand", "haze", "photon"];

/**
 * Quote card next to "What is a stablecoin?" (Figma 917:16436): a statement
 * on Cardano Blue, below a cluster of discs in the brand colors. Phones get
 * the Mobile / Banner / Explainer of the design (HighlightCallout).
 *
 * @param {object} props
 * @param {React.ReactNode} props.text The statement, already translated.
 */
export default function PullQuote({ text }) {
  const noise = useBaseUrl("/img/web2026/hero/noise.webp");
  return (
    <>
      <div className={styles.card} style={{ "--pull-quote-noise": `url(${noise})` }}>
        <div className={styles.art} aria-hidden="true">
          {DISCS.map((disc) => (
            <span key={disc} className={`${styles.disc} ${styles[disc]}`} />
          ))}
        </div>
        <span className={styles.noise} aria-hidden="true" />
        <p className={styles.quote}>{text}</p>
      </div>
      <HighlightCallout art="05" className={styles.mobile}>
        {text}
      </HighlightCallout>
    </>
  );
}
