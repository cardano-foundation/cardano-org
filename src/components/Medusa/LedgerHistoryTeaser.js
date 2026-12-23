import React from "react";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { translate } from "@docusaurus/Translate";
import styles from "./ledgerHistoryTeaser.module.css";

/**
 * Dark panel with a still of the cardano-ledger visualization that leads to
 * /ledger-history. The still has the panel's own background color, so its
 * edges do not show.
 */
export default function LedgerHistoryTeaser() {
  return (
    <section className={styles.teaser}>
      <div className={styles.content}>
        <h2 className={styles.title}>
          {translate({ id: "ledgerHistory.page.title", message: "The cardano-ledger history" })}
        </h2>
        <p className={styles.text}>
          {translate({
            id: "ledgerHistory.page.description",
            message:
              "Watch the cardano-ledger repository grow month by month since 2018, era by era, in an interactive 3D visualization.",
          })}
        </p>
        <Link className="button button--primary button--arrow" to="/ledger-history">
          {translate({ id: "home.hero.vizBadge.link", message: "Explore the history" })}
        </Link>
      </div>
      <img
        className={styles.image}
        src={useBaseUrl("/img/ledger-history-still.webp")}
        alt=""
        width="1080"
        height="1002"
        loading="lazy"
      />
    </section>
  );
}
