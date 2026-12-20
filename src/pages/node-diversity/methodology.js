import React from "react";
import Link from "@docusaurus/Link";
import Translate, { translate } from "@docusaurus/Translate";
import NodeDiversitySite from "@site/src/components/NodeDiversity/Site";

export default function Methodology() {
  return (
    <NodeDiversitySite title={translate({ id: "nodeDiversity.method.metaTitle", message: "Methodology · Cardano Node Diversity" })} active="methodology">
      <main id="main">
        <section id="method" className="section wrap">
          <div className="heading">
            <div>
              <p className="eyebrow"><Translate id="nodeDiversity.method.eyebrow">HOW TO COMPARE RESULTS</Translate></p>
              <h1><Translate id="nodeDiversity.method.title">Same rules for every client</Translate></h1>
            </div>
            <p>
              <Translate id="nodeDiversity.method.description">A fair comparison starts with the same tests and expected results for every node. That helps you tell when a node behaved differently and when there isn’t enough comparable evidence to say.</Translate>
            </p>
          </div>
          <aside className="panel protocol-reference">
            <h3><Translate id="nodeDiversity.method.references.title">Use shared protocol references</Translate></h3>
            <p>
              <Translate id="nodeDiversity.method.references.description" values={{ blueprint: <a href="https://cardano-scaling.github.io/cardano-blueprint/">Cardano Blueprint</a> }}>{"The {blueprint} explains the rules each test checks. Link to the formal specification where one exists and publish the exact test cases and expected results so any client team can rerun them."}</Translate>
            </p>
            <p className="reference-links">
              <a href="https://cardano-scaling.github.io/cardano-blueprint/ledger/index.html"><Translate id="nodeDiversity.method.references.blueprint">Blueprint ledger example</Translate></a>
              <a href="https://github.com/IntersectMBO/formal-ledger-specifications"><Translate id="nodeDiversity.method.references.formal">Formal ledger specification</Translate></a>
              <a href="https://github.com/pragma-org/node-diversity-conformance"><Translate id="nodeDiversity.method.references.tests">PRAGMA conformance tests</Translate></a>
            </p>
          </aside>
          <div className="method">
            <article>
              <h3><Translate id="nodeDiversity.method.sameTests.title">Run the same test set</Translate></h3>
              <p>
                <Translate id="nodeDiversity.method.sameTests.description">Start with Ledger Rules. Use the same test revision for all clients and record the node build, Cardano era and run date so others can reproduce the comparison.</Translate>
              </p>
            </article>
            <article>
              <h3><Translate id="nodeDiversity.method.meaning.title">Show what the results mean</Translate></h3>
              <p>
                <Translate id="nodeDiversity.method.meaning.description">Show which results matched, which differed and which weren’t reported. Flag older or unverified test revisions separately and say whether a report came from the client team or an independent run.</Translate>
              </p>
            </article>
            <article>
              <h3><Translate id="nodeDiversity.method.open.title">Keep the process open</Translate></h3>
              <p>
                <Translate id="nodeDiversity.method.open.description">PRAGMA would steward the tests, reporting and public corrections. Any client team could propose changes or submit results from a shareable build or a signed report, with its limits stated. No one client team would set the tests for everyone.</Translate>
              </p>
            </article>
          </div>
          <aside id="adoption" className="panel protocol-reference producer-context">
            <h3><Translate id="nodeDiversity.method.headers.title">What block headers don’t tell us</Translate></h3>
            <p>
              <Translate id="nodeDiversity.method.headers.description">Producer signals describe blocks, not the number of nodes or stake pools running each client. A voluntary operator survey could help answer that separate question. No survey data is included here.</Translate>
            </p>
          </aside>
        </section>

        <section id="why-diversity-detail" className="wrap why-brief" aria-labelledby="why-title">
          <div className="why-banner">
            <h2 id="why-title"><Translate id="nodeDiversity.method.why.title">Node diversity is not optional.</Translate></h2>
            <p>
              <Translate id="nodeDiversity.method.why.description" values={{ guide: <a href="https://developers.cardano.org/docs/operators/basics/stake-pool-networking/"><Translate id="nodeDiversity.method.why.guide">How Cardano nodes work together</Translate></a> }}>{"When many operators run the same software, one bug can affect them all at once. Independent nodes reduce that shared risk, but they still need to agree on the same rules. {guide}."}</Translate>
            </p>
          </div>
        </section>
        <p className="wrap relay-context" id="mithril-bootstrap">
          <strong><Translate id="nodeDiversity.method.mithril.title">Mithril bootstrap verification:</Translate></strong>{" "}<Translate id="nodeDiversity.method.mithril.description">Mark a bootstrap verified only after restoring a snapshot and confirming the node reaches chain tip. Record the network and versions tested.</Translate>
        </p>
        <p className="wrap relay-context method-detail-link">
          <Link to="/node-diversity/#producer-signals">
            <Translate id="nodeDiversity.method.productionLink">See block production evidence and the method for each network</Translate>
          </Link>
          .
        </p>
      </main>
    </NodeDiversitySite>
  );
}
