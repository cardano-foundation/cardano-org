import React from "react";
import { translate } from "@docusaurus/Translate";
import NodeDiversitySite from "@site/src/components/NodeDiversity/Site";
import AppBackendsContent from "@site/src/components/NodeDiversity/AppBackendsContent";
import ReleaseFreshness from "@site/src/components/NodeDiversity/ReleaseFreshness";

const REVIEWED_RELEASES = [
  { name: "Cardano node", repo: "IntersectMBO/cardano-node", reviewed: "11.2.4" },
  { name: "Amaru", repo: "pragma-org/amaru", reviewed: "v10.11.20261217" },
  { name: "Dingo", repo: "blinklabs-io/dingo", reviewed: "v0.100.0" },
  {
    name: "Gerolamo",
    repo: "HarmonicLabs/gerolamo",
    kind: "commit",
    reviewed: "ce21df43527b0964b551b4990d9a088ffac27209",
  },
  { name: "Dolos", repo: "txpipe/dolos", reviewed: "v1.6.6" },
  { name: "Kupo", repo: "CardanoSolutions/kupo", reviewed: "v2.12" },
  { name: "Ogmios", repo: "CardanoSolutions/ogmios", reviewed: "v7.0.0" },
  { name: "cardano-db-sync", repo: "IntersectMBO/cardano-db-sync", reviewed: "13.8.0.0" },
];

export default function AppBackends() {
  return (
    <NodeDiversitySite
      title={translate({ id: "nodeDiversity.apps.metaTitle", message: "App backends · Cardano Node Diversity" })}
      description={translate({
        id: "nodeDiversity.apps.metaDescription",
        message: "Compare documented Cardano app backend options for Cardano node, Amaru, Dingo, Gerolamo and Dolos.",
      })}
      compactFooter
    >
      <main id="main" className="wrap">
        <AppBackendsContent />
        <ReleaseFreshness releases={REVIEWED_RELEASES} />
      </main>
    </NodeDiversitySite>
  );
}
