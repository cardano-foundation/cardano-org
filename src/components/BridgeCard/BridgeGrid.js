import React from "react";
import BridgeCard from "./index";
import { BRIDGED_STABLECOINS } from "@site/src/data/stablecoins";
import styles from "./grid.module.css";

/**
 * The bridged stablecoins as a directory list of Card / Stablecoin Bridge rows.
 */
export default function BridgeGrid() {
  return (
    <div className={styles.grid}>
      {BRIDGED_STABLECOINS.map((coin) => (
        <BridgeCard key={coin.id} name={coin.name} logo={coin.logo} body={coin.body} href={coin.href} />
      ))}
    </div>
  );
}
