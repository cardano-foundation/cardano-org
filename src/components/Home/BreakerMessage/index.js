import React from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { translate } from "@docusaurus/Translate";
import styles from "./styles.module.css";

// Breaker message between "Reliable for every use" and the audience blocks (Figma
// 878:10019, mobile 963:16780): a row of overlapping brand discs running in
// from the left edge, and a short statement on the right. The discs are
// drawn in CSS from the brand tokens; the film grain is the Figma noise tile.
export default function BreakerMessage() {
  const noise = useBaseUrl("/img/web2026/home/breaker-noise.png");
  return (
    <section className={styles.breaker} style={{ "--breaker-noise": `url(${noise})` }}>
      <div className={styles.circles} aria-hidden="true">
        <span className={`${styles.circle} ${styles.obsidian}`} />
        <span className={`${styles.circle} ${styles.blue}`} />
        <span className={`${styles.circle} ${styles.glass}`} />
        <span className={`${styles.circle} ${styles.photon}`} />
      </div>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <h2 className={styles.title}>
            {translate({ id: "home.breaker.title", message: "Get the trust the future needs" })}
          </h2>
          <p className={styles.text}>
            {translate({
              id: "home.breaker.text",
              message: "Explore a blockchain with the flexibility to serve every user and every industry.",
            })}
          </p>
        </div>
      </div>
    </section>
  );
}
