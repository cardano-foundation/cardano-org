import React from "react";
import { translate } from "@docusaurus/Translate";
import NumberedSteps from "@site/src/components/Layout/NumberedSteps";
import Grid from "@site/src/components/Layout/Grid";
import BridgeCard from "@site/src/components/BridgeCard";
import { GET_STARTED_STEPS, DIRECT_MINT_LINKS } from "@site/src/data/stablecoins";
import styles from "./styles.module.css";

const STEPS = GET_STARTED_STEPS.map((step) => ({ title: step.title, text: step.body }));

/**
 * "How to get stablecoins" body (Figma 928:16543): the four starter steps as
 * a NumberedSteps timeline, then the routes band with a Card / Stablecoin
 * Bridge tile per bridge or direct mint route. Phones get the inline steps of
 * Mobile / Step / Numbered.
 */
export default function GetStablecoinsSteps() {
  return (
    <div className={styles.wrap}>
      <h3 className={styles.subhead}>
        {translate({
          id: "stablecoins.getStarted.scratch.title",
          message: "Starting from scratch?",
        })}
      </h3>
      {/* The timeline on desktop, the inline list on phones. Columns of at
          least 200px keep all four steps in one row from 997px up, so the
          timeline never wraps into three plus one. */}
      <NumberedSteps
        steps={STEPS}
        layout="stacked"
        mobileLayout="inline"
        headingLevel={4}
        minItemWidth="200px"
        className={styles.steps}
      />

      <div className={styles.routes}>
        <div className={styles.routesHeading}>
          <h3 className={styles.routesTitle}>
            {translate({
              id: "stablecoins.getStarted.alreadyOn.title",
              message: "Already on a blockchain ecosystem?",
            })}
          </h3>
          <p className={styles.routesLead}>
            {translate({
              id: "stablecoins.getStarted.alreadyOn.lead",
              message: "Bridge or buy directly.",
            })}
          </p>
        </div>
        {/* The columns (1, 2 or 4, never 3) come from styles.routesList. */}
        <Grid as="ul" minItemWidth="220px" fit className={styles.routesList}>
          {DIRECT_MINT_LINKS.map((route) => (
            <li key={route.id}>
              <BridgeCard
                layout="card"
                name={route.title}
                body={route.body}
                href={route.href}
                linkLabel={route.linkLabel}
                headingLevel={4}
              />
            </li>
          ))}
        </Grid>
      </div>
    </div>
  );
}
