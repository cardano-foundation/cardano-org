import React from "react";
import Translate, { translate } from "@docusaurus/Translate";
import NodeDiversitySite from "@site/src/components/NodeDiversity/Site";
import ConformanceResults from "@site/src/components/NodeDiversity/ConformanceResults";

export default function Conformance() {
  return (
    <NodeDiversitySite title={translate({ id: "nodeDiversity.conformance.metaTitle", message: "Conformance results · Cardano Node Diversity" })} active="conformance">
      <main id="main">
        <div className="wrap">
          <section id="evidence" className="section">
            <div className="heading">
              <div>
                <p className="eyebrow"><Translate id="nodeDiversity.conformance.eyebrow">CURRENT EVIDENCE</Translate></p>
                <h1><Translate id="nodeDiversity.conformance.title">Conformance results</Translate></h1>
              </div>
              <p>
                <Translate
                  id="nodeDiversity.conformance.description"
                  values={{ dashboard: <a href="https://pragma-org.github.io/node-diversity-conformance/"><Translate id="nodeDiversity.conformance.description.dashboard">PRAGMA’s conformance dashboard</Translate></a> }}
                >
                  {"Published project CI reports, drawn from {dashboard}. This page checks for new PRAGMA builds when opened and while you’re viewing it. These are not independent test runs."}
                </Translate>
              </p>
            </div>
            <ConformanceResults />
            <aside className="note">
              <strong><Translate id="nodeDiversity.conformance.external.title">Project reports outside the dashboard.</Translate></strong>{" "}
              <Translate
                id="nodeDiversity.conformance.external.description"
                values={{ gerolamo: <a href="https://github.com/HarmonicLabs/gerolamo#vendored-libraries-vendor"><Translate id="nodeDiversity.conformance.external.gerolamo">Gerolamo publishes its own conformance notes</Translate></a> }}
              >
                {"{gerolamo} for CBOR decoding, ledger rules and UPLC. Its results are not in this dashboard snapshot and aren’t scored here against a shared test revision."}
              </Translate>
            </aside>
            <aside className="note">
              <strong><Translate id="nodeDiversity.conformance.performance.title">Performance is separate.</Translate></strong>{" "}
              <Translate
                id="nodeDiversity.conformance.performance.description"
                values={{
                  pragma: <a href="https://pragma-org.github.io/node-diversity-conformance/scenarios/uplc-turbo/">PRAGMA’s UPLC benchmarks</a>,
                  blink: <a href="https://github.com/blinklabs-io/cardano-plutus-vm-benchmark">Blink Labs’ Cardano Plutus VM Benchmark</a>,
                  results: <a href="https://blinklabs-io.github.io/cardano-plutus-vm-benchmark/"><Translate id="nodeDiversity.conformance.performance.results">results</Translate></a>,
                }}
              >
                {"Explore {pragma} and {blink} ({results}). These compare script evaluators, not full node performance. Compare speed or memory only when the workload, settings and hardware are comparable. Functional test results do not certify production readiness."}
              </Translate>
            </aside>
          </section>
        </div>
      </main>
    </NodeDiversitySite>
  );
}
