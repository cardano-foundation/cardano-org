import React from "react";
import { translate } from "@docusaurus/Translate";
import NodeDiversitySite from "@site/src/components/NodeDiversity/Site";
import OperatorGuideContent from "@site/src/components/NodeDiversity/OperatorGuideContent";
import ReleaseFreshness from "@site/src/components/NodeDiversity/ReleaseFreshness";

const REVIEWED_RELEASES = [
  { name: "Cardano node", repo: "IntersectMBO/cardano-node", reviewed: "11.2.4" },
  { name: "Amaru", repo: "pragma-org/amaru", reviewed: "v10.11.20261217" },
  {
    name: "Bean",
    repo: "zw3rk/bean",
    kind: "commit",
    reviewed: "689815db394ad7eab13289ec960ddd736cb85358",
  },
  { name: "Dingo", repo: "blinklabs-io/dingo", reviewed: "v0.100.0" },
  {
    name: "Dugite",
    repo: "michaeljfazio/dugite",
    kind: "commit",
    reviewed: "cab4ef96ed4b50109054219d6a1ee9ea0331c10b",
  },
  { name: "Yggdrasil", repo: "yggdrasil-node/Cardano-node", reviewed: "v0.2.0" },
];

export default function OperatorGuide() {
  return (
    <NodeDiversitySite title={translate({ id: "nodeDiversity.operator.metaTitle", message: "Operator guide · Cardano Node Diversity" })}>
      <main id="main">
        <OperatorGuideContent />
        <div className="wrap"><ReleaseFreshness releases={REVIEWED_RELEASES} /></div>
      </main>
    </NodeDiversitySite>
  );
}
