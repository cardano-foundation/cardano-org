import React from "react";
import { translate } from "@docusaurus/Translate";
import StablecoinCard from "./index";
import { NATIVE_STABLECOINS } from "@site/src/data/stablecoins";
import { formatUsdShort } from "@site/src/components/Stablecoins/useStablecoinLiveData";
import styles from "./grid.module.css";

const MARKET_CAP_LABEL = translate({
  id: "stablecoins.meta.marketCap",
  message: "Market cap",
});
const ISSUER_LABEL = translate({ id: "stablecoins.meta.issuer", message: "Issuer" });
const LAUNCHED_LABEL = translate({
  id: "stablecoins.meta.launched",
  message: "Launched",
});

// The three facts of the Figma row: live market cap, issuer, and launch date.
function rowFacts(coin, pricesById, pricesStatus) {
  const live = pricesById?.[coin.id];
  return [
    {
      label: MARKET_CAP_LABEL,
      value: formatUsdShort(live?.usd_market_cap, pricesStatus),
    },
    { label: ISSUER_LABEL, value: coin.row.issuer },
    { label: LAUNCHED_LABEL, value: coin.row.launched },
  ];
}

/**
 * The native stablecoins as a list of Row / Stablecoin entries, with the live
 * market cap from `useStablecoinLiveData`.
 *
 * @param {object} props
 * @param {object} [props.liveData] Result of `useStablecoinLiveData()`.
 */
export default function StablecoinGrid({ liveData }) {
  const pricesById = liveData?.pricesById ?? null;
  const pricesStatus = liveData?.pricesStatus ?? "loading";

  return (
    <div className={styles.grid}>
      {NATIVE_STABLECOINS.map((coin) => (
        <StablecoinCard
          key={coin.id}
          name={coin.name}
          logo={coin.logo}
          href={coin.href}
          learnMore={coin.learnMore}
          tags={[coin.row.type]}
          tagline={coin.row.headline}
          body={[coin.row.summary]}
          metadata={rowFacts(coin, pricesById, pricesStatus)}
        />
      ))}
    </div>
  );
}
