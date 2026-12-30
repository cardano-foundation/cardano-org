import React, { useEffect } from "react";
import Layout from "@theme/Layout";
import { useHistory } from "@docusaurus/router";
import OpenGraphInfo from "@site/src/components/Layout/OpenGraphInfo";
import Explorer from "@site/src/components/Medusa/Explorer";
import styles from "./ledger-history.module.css";
import { translate } from "@docusaurus/Translate";

export default function LedgerHistoryPage() {
  const title = translate({ id: "ledgerHistory.page.title", message: "The cardano-ledger history" });
  const description = translate({
    id: "ledgerHistory.page.description",
    message: "Watch the cardano-ledger repository grow month by month since 2018, era by era, in an interactive 3D visualization.",
  });
  const history = useHistory();
  // Safari drops the smooth scroll to the top of a new page while the
  // visualization starts, which leaves the visitor below it. Jumping there at
  // once avoids that. Back, forward and a reload keep the browser's position.
  useEffect(() => {
    if (history.action !== "POP") window.scrollTo({ top: 0, behavior: "instant" });
  }, [history]);
  return (
    <Layout title={title} description={description}>
      <OpenGraphInfo pageName="ledger-history" title={title} description={description} />
      <main>
        <h1 className={styles.srOnly}>{title}</h1>
        <Explorer />
      </main>
    </Layout>
  );
}
