import React from "react";
import { translate } from "@docusaurus/Translate";
import StatFigure, { StatStrip } from "@site/src/components/Layout/StatFigure";
import { NATIVE_STABLECOINS } from "@site/src/data/stablecoins";
import { formatAdaFee, formatUsdShort } from "../useStablecoinLiveData";
import styles from "./styles.module.css";

function combinedMarketCap(pricesById) {
  if (!pricesById) return null;
  let total = 0;
  let any = false;
  for (const coin of NATIVE_STABLECOINS) {
    const p = pricesById[coin.id];
    if (p && typeof p.usd_market_cap === "number") {
      total += p.usd_market_cap;
      any = true;
    }
  }
  return any ? total : null;
}

/**
 * The stat strip of the stablecoins intro: average transfer fee, number of
 * native stablecoins, and their combined market cap, as StatFigure strip
 * cells, followed by the "Live Market Data" note.
 *
 * @param {object} props
 * @param {object} [props.liveData] Result of `useStablecoinLiveData()`.
 */
export default function StablecoinsStatsBar({ liveData }) {
  const pricesById = liveData?.pricesById ?? null;
  const pricesStatus = liveData?.pricesStatus ?? "loading";
  const avgFeeAda = liveData?.avgFeeAda ?? null;
  const feeStatus = liveData?.feeStatus ?? "loading";

  const items = [
    {
      key: "fee",
      eyebrow: translate({ id: "stablecoins.stats.fee.eyebrow", message: "Network data" }),
      value: formatAdaFee(avgFeeAda, feeStatus),
      label: translate({ id: "stablecoins.stats.fee.label", message: "Average transfer fee" }),
      loading: feeStatus === "loading",
    },
    {
      key: "count",
      eyebrow: translate({ id: "stablecoins.stats.count.eyebrow", message: "Ecosystem" }),
      value: String(NATIVE_STABLECOINS.length),
      label: translate({
        id: "stablecoins.stats.count.label",
        message: "Native stablecoins on Cardano",
      }),
      loading: false,
    },
    {
      key: "cap",
      eyebrow: translate({ id: "stablecoins.stats.cap.eyebrow", message: "Market data" }),
      value: formatUsdShort(combinedMarketCap(pricesById), pricesStatus),
      label: translate({
        id: "stablecoins.stats.cap.label",
        message: "Combined native market cap",
      }),
      loading: pricesStatus === "loading",
    },
  ];

  return (
    <div className={styles.wrap}>
      <div
        role="group"
        aria-label={translate({
          id: "stablecoins.stats.ariaLabel",
          message: "Stablecoin ecosystem stats",
        })}
      >
        <StatStrip columns={3} mobileColumns={1}>
          {items.map((item) => (
            <StatFigure
              key={item.key}
              variant="strip"
              eyebrow={item.eyebrow}
              value={item.value}
              label={item.label}
              loading={item.loading}
            />
          ))}
        </StatStrip>
      </div>
      <div className={styles.note}>
        <p className={styles.live}>
          <span className={styles.liveTag}>
            <span className={styles.dot} aria-hidden="true" />
            {translate({ id: "stablecoins.stats.live.label", message: "Live Market Data" })}
          </span>
          <a
            className={styles.source}
            href="https://www.coingecko.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            CoinGecko
          </a>
        </p>
        <p className={styles.lag}>
          {translate({
            id: "stablecoins.stats.live.lag",
            message: "Values may lag exchange tickers by a few minutes.",
          })}
        </p>
      </div>
    </div>
  );
}
