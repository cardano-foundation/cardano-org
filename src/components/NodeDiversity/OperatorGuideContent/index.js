/* eslint-disable jsx-a11y/no-noninteractive-tabindex -- scrollable data regions must be keyboard focusable */
import React from "react";
import Link from "@docusaurus/Link";
import Translate, { translate } from "@docusaurus/Translate";

const REVIEW_LABEL = translate({
  id: "nodeDiversity.operator.reviewed",
  message: "LAST REVIEWED DEC 20, 2026 · SOURCE CHECKS AUTOMATIC",
});

const DETAIL_LABELS = {
  try: translate({ id: "nodeDiversity.operator.detail.try", message: "Try it" }),
  monitor: translate({ id: "nodeDiversity.operator.detail.monitor", message: "Monitor it" }),
  setup: translate({ id: "nodeDiversity.operator.detail.setup", message: "Setup and storage" }),
  support: translate({ id: "nodeDiversity.operator.detail.support", message: "What it supports" }),
};
const RELAY_DOCUMENTED = translate({
  id: "nodeDiversity.operator.relay.status.documented",
  message: "Relay setup documented",
});

// Keep each reviewed claim beside the documentation URL that supports it.
// ReleaseFreshness only warns about newer revisions; it never rewrites these
// claims without a human documentation review.
const RELAY_OPTIONS = [
  {
    name: "Cardano node",
    version: translate({ id: "nodeDiversity.operator.relay.cardano.version", message: "Release 11.2.4" }),
    versionUrl: "https://github.com/IntersectMBO/cardano-node/releases/tag/11.2.4",
    status: RELAY_DOCUMENTED,
    summary: translate({ id: "nodeDiversity.operator.relay.cardano.summary", message: "Run the reference relay alongside your block producer." }),
    details: [
      {
        label: DETAIL_LABELS.try,
        content: (
          <>
            <strong><Translate id="nodeDiversity.operator.detail.mainnet">Mainnet setup:</Translate></strong>{" "}
            <a href="https://developers.cardano.org/docs/operate-a-stake-pool/node-operations/topology/">
              <Translate id="nodeDiversity.operator.relay.cardano.mainnetLink">Relay topology guide</Translate>
            </a>
            <br />
            <strong><Translate id="nodeDiversity.operator.detail.testnet">Testnet quickstart:</Translate></strong>{" "}
            <a href="https://developers.cardano.org/docs/operate-a-stake-pool/node-operations/running-cardano/#networks-and-configuration-files">
              <Translate id="nodeDiversity.operator.relay.cardano.testnetLink">Testnet network setup</Translate>
            </a>
          </>
        ),
      },
      {
        label: DETAIL_LABELS.monitor,
        content: (
          <a href="https://developers.cardano.org/docs/operators/monitoring/monitoring-overview/">
            <Translate id="nodeDiversity.operator.relay.cardano.monitorLink">Operator monitoring guide</Translate>
          </a>
        ),
      },
      {
        label: DETAIL_LABELS.setup,
        content: (
          <a href="https://developers.cardano.org/docs/get-started/cardano-node/installing-cardano-node/">
            <Translate id="nodeDiversity.operator.relay.cardano.setupLink">Installation and hardware</Translate>
          </a>
        ),
      },
      {
        label: DETAIL_LABELS.support,
        content: (
          <>
            <a href="https://input-output-hk.github.io/cardano-init/user-guide/infrastructure.html">
              <Translate id="nodeDiversity.operator.relay.cardano.supportLink">Ogmios and Kupo</Translate>
            </a>
            <Translate id="nodeDiversity.operator.relay.cardano.supportDescription">: run as separate services.</Translate>
          </>
        ),
      },
    ],
  },
  {
    name: "Amaru",
    version: translate({ id: "nodeDiversity.operator.relay.amaru.version", message: "Release v10.11.20261217 (beta)" }),
    versionUrl: "https://github.com/pragma-org/amaru/releases/tag/v10.11.20261217",
    status: RELAY_DOCUMENTED,
    summary: translate({ id: "nodeDiversity.operator.relay.amaru.summary", message: "Bootstrap a relay from a snapshot, then configure its peers." }),
    details: [
      {
        label: DETAIL_LABELS.try,
        content: (
          <>
            <strong><Translate id="nodeDiversity.operator.detail.mainnet">Mainnet setup:</Translate></strong>{" "}
            <a href="https://github.com/pragma-org/amaru/blob/v10.11.20261217/docs/BOOTSTRAP.md#bootstrap-snapshots">
              <Translate id="nodeDiversity.operator.relay.amaru.mainnetLink">Mainnet bootstrap guide</Translate>
            </a>
            <br />
            <strong><Translate id="nodeDiversity.operator.detail.testnet">Testnet quickstart:</Translate></strong>{" "}
            <a href="https://amaru.global/user-guide/quickstart/"><Translate id="nodeDiversity.operator.relay.amaru.testnetLink">Preprod quickstart</Translate></a>
          </>
        ),
      },
      {
        label: DETAIL_LABELS.monitor,
        content: (
          <>
            <a href="https://github.com/pragma-org/amaru/tree/v10.11.20261217/monitoring#monitoring">
              <Translate id="nodeDiversity.operator.relay.amaru.monitorLink">Metrics and dashboards</Translate>
            </a>
            <Translate id="nodeDiversity.operator.relay.amaru.monitorDescription">. This beta improves peer handling and can fetch more than 1,000 blocks per request.</Translate>
          </>
        ),
      },
      {
        label: DETAIL_LABELS.setup,
        content: (
          <>
            <a href="https://github.com/pragma-org/amaru/blob/v10.11.20261217/docs/BOOTSTRAP.md#bootstrap-snapshots">
              <Translate id="nodeDiversity.operator.relay.amaru.setupLink">Bootstrap and snapshots</Translate>
            </a>
            <Translate id="nodeDiversity.operator.relay.amaru.setupDescription">. Bootstrap does not fetch the entire chain history; compare disk use with the same history retained.</Translate>
          </>
        ),
      },
      {
        label: DETAIL_LABELS.support,
        content: (
          <>
            <Translate id="nodeDiversity.operator.relay.amaru.supportPrefix">Ogmios and Kupo: not verified. The release documents an</Translate>{" "}
            <a href="https://github.com/pragma-org/amaru/blob/v10.11.20261217/docs/SUBMIT_API.md">
              <Translate id="nodeDiversity.operator.relay.amaru.supportLink">HTTP transaction submission API</Translate>
            </a>
            .
          </>
        ),
      },
    ],
  },
  {
    name: "Bean",
    version: translate({ id: "nodeDiversity.operator.relay.bean.version", message: "Reviewed commit 689815d" }),
    versionUrl: "https://github.com/zw3rk/bean/commit/689815db394ad7eab13289ec960ddd736cb85358",
    status: RELAY_DOCUMENTED,
    summary: translate({ id: "nodeDiversity.operator.relay.bean.summary", message: "Run Bean as a non-forging relay using its network presets and peer settings." }),
    details: [
      {
        label: DETAIL_LABELS.try,
        content: (
          <>
            <strong><Translate id="nodeDiversity.operator.detail.quickstart">Quickstart:</Translate></strong> <a href="https://github.com/zw3rk/bean#quick-start"><Translate id="nodeDiversity.operator.relay.bean.quickstartLink">Relay setup</Translate></a>
            <br />
            <strong><Translate id="nodeDiversity.operator.detail.networks">Network options:</Translate></strong>{" "}
            <a href="https://github.com/zw3rk/bean/blob/master/docs/networks.md">
              <Translate id="nodeDiversity.operator.relay.bean.networksLink">Mainnet, Preprod and Preview</Translate>
            </a>
          </>
        ),
      },
      {
        label: DETAIL_LABELS.monitor,
        content: translate({ id: "nodeDiversity.operator.relay.bean.monitor", message: "The quickstart documents a Prometheus-compatible metrics endpoint and checking the tip with cardano-cli." }),
      },
      {
        label: DETAIL_LABELS.setup,
        content: (
          <>
            <a href="https://github.com/zw3rk/bean/blob/master/docs/mithril.md">
              <Translate id="nodeDiversity.operator.relay.bean.setupLink">Built-in Mithril snapshot download and verification</Translate>
            </a>
            <Translate id="nodeDiversity.operator.relay.bean.setupDescription">. The project says full from-genesis Mainnet sync and history truncation are not yet verified.</Translate>
          </>
        ),
      },
      {
        label: DETAIL_LABELS.support,
        content: translate({ id: "nodeDiversity.operator.relay.bean.support", message: "cardano-cli connects through Bean’s node-to-client socket. Ogmios and Kupo: not verified." }),
      },
    ],
  },
  {
    name: "Dingo",
    version: translate({ id: "nodeDiversity.operator.relay.dingo.version", message: "Release v0.100.0" }),
    versionUrl: "https://github.com/blinklabs-io/dingo/releases/tag/v0.100.0",
    status: RELAY_DOCUMENTED,
    summary: translate({ id: "nodeDiversity.operator.relay.dingo.summary", message: "Run an additional relay using Dingo’s core storage mode." }),
    details: [
      {
        label: DETAIL_LABELS.try,
        content: (
          <>
            <strong><Translate id="nodeDiversity.operator.detail.mainnet">Mainnet setup:</Translate></strong>{" "}
            <a href="https://docs.blinklabs.io/guides/dingo/005-node-configuration/#choose-a-node-role">
              <Translate id="nodeDiversity.operator.relay.dingo.mainnetLink">Relay mode and configuration</Translate>
            </a>
            <br />
            <strong><Translate id="nodeDiversity.operator.detail.testnet">Testnet quickstart:</Translate></strong>{" "}
            <a href="https://docs.blinklabs.io/guides/dingo/002-quick-start-overview/"><Translate id="nodeDiversity.operator.relay.dingo.testnetLink">Preview quickstart</Translate></a>
          </>
        ),
      },
      {
        label: DETAIL_LABELS.monitor,
        content: (
          <a href="https://docs.blinklabs.io/guides/dingo/spo-guides/008-grafana-dashboard/">
            <Translate id="nodeDiversity.operator.relay.dingo.monitorLink">Grafana dashboards</Translate>
          </a>
        ),
      },
      {
        label: DETAIL_LABELS.setup,
        content: (
          <a href="https://docs.blinklabs.io/guides/dingo/005-node-configuration/">
            <Translate id="nodeDiversity.operator.relay.dingo.setupLink">Storage modes and configuration</Translate>
          </a>
        ),
      },
      {
        label: DETAIL_LABELS.support,
        content: (
          <>
            <a href="https://github.com/blinklabs-io/dingo/blob/v0.100.0/README.md"><Translate id="nodeDiversity.operator.relay.dingo.kupoLink">Kupo-compatible API</Translate></a>
            <Translate id="nodeDiversity.operator.relay.dingo.kupoDescription">: built in, requires API storage mode.</Translate>
            <br />
            <a href="https://github.com/blinklabs-io/dingo/blob/v0.100.0/README.md"><Translate id="nodeDiversity.operator.relay.dingo.ogmiosLink">Built-in Ogmios v7</Translate></a>
            <Translate id="nodeDiversity.operator.relay.dingo.ogmiosDescription">: optional in both core and API storage modes.</Translate>
          </>
        ),
      },
    ],
  },
  {
    name: "Dugite",
    version: translate({ id: "nodeDiversity.operator.relay.dugite.version", message: "Project quickstart" }),
    versionUrl: "https://github.com/michaeljfazio/dugite#quick-start",
    status: RELAY_DOCUMENTED,
    summary: translate({ id: "nodeDiversity.operator.relay.dugite.summary", message: "Start a relay with the project’s network presets and peer settings." }),
    details: [
      {
        label: DETAIL_LABELS.try,
        content: (
          <>
            <strong><Translate id="nodeDiversity.operator.detail.mainnet">Mainnet setup:</Translate></strong>{" "}
            <Translate id="nodeDiversity.operator.relay.dugite.mainnet" values={{ command: <a href="https://github.com/michaeljfazio/dugite#quick-start"><Translate id="nodeDiversity.operator.relay.dugite.mainnetCommand">Mainnet relay command</Translate></a>, configuration: <a href="https://michaeljfazio.github.io/dugite/running/configuration.html"><Translate id="nodeDiversity.operator.relay.dugite.configuration">configuration</Translate></a> }}>{"{command} and {configuration}"}</Translate>
            <br />
            <strong><Translate id="nodeDiversity.operator.detail.testnet">Testnet quickstart:</Translate></strong>{" "}
            <a href="https://github.com/michaeljfazio/dugite#quick-start"><Translate id="nodeDiversity.operator.relay.dugite.testnetLink">Preview quickstart</Translate></a>
          </>
        ),
      },
      {
        label: DETAIL_LABELS.setup,
        content: (
          <>
            <a href="https://michaeljfazio.github.io/dugite/running/configuration.html">
              <Translate id="nodeDiversity.operator.relay.dugite.setupLink">Relay mode and peer settings</Translate>
            </a>
            <Translate id="nodeDiversity.operator.relay.dugite.setupDescription">. The project tests a Dugite relay with a Cardano node block producer on a local devnet.</Translate>
          </>
        ),
      },
      { label: DETAIL_LABELS.support, content: translate({ id: "nodeDiversity.operator.relay.dugite.support", message: "Ogmios and Kupo: not verified." }) },
    ],
  },
  {
    name: "Yggdrasil",
    version: translate({ id: "nodeDiversity.operator.relay.yggdrasil.version", message: "Project quickstart" }),
    versionUrl: "https://yggdrasil-node.github.io/Cardano-node/manual/quick-start/",
    status: RELAY_DOCUMENTED,
    summary: translate({ id: "nodeDiversity.operator.relay.yggdrasil.summary", message: "Run a nonproducing relay that accepts inbound peers." }),
    details: [
      {
        label: DETAIL_LABELS.try,
        content: (
          <>
            <strong><Translate id="nodeDiversity.operator.detail.mainnet">Mainnet setup:</Translate></strong>{" "}
            <Translate id="nodeDiversity.operator.relay.yggdrasil.mainnet" values={{ quickstart: <a href="https://yggdrasil-node.github.io/Cardano-node/manual/quick-start/"><Translate id="nodeDiversity.operator.relay.yggdrasil.quickstart">Mainnet quickstart</Translate></a>, inbound: <a href="https://yggdrasil-node.github.io/Cardano-node/manual/cli-reference/"><Translate id="nodeDiversity.operator.relay.yggdrasil.inbound">inbound serving guide</Translate></a> }}>{"{quickstart} and {inbound}"}</Translate>
            <br />
            <strong><Translate id="nodeDiversity.operator.detail.testnet">Testnet quickstart:</Translate></strong>{" "}
            <a href="https://yggdrasil-node.github.io/Cardano-node/manual/networks/"><Translate id="nodeDiversity.operator.relay.yggdrasil.testnetLink">Preprod and Preview presets</Translate></a>
          </>
        ),
      },
      {
        label: DETAIL_LABELS.monitor,
        content: <a href="https://yggdrasil-node.github.io/Cardano-node/manual/monitoring/"><Translate id="nodeDiversity.operator.relay.yggdrasil.monitorLink">Monitoring guide</Translate></a>,
      },
      {
        label: DETAIL_LABELS.support,
        content: (
          <>
            <Translate id="nodeDiversity.operator.relay.yggdrasil.support" values={{ cli: <a href="https://yggdrasil-node.github.io/Cardano-node/manual/cli-reference/"><Translate id="nodeDiversity.operator.relay.yggdrasil.cli">Yggdrasil’s own CLI</Translate></a> }}>{"Ogmios and Kupo: not verified. {cli} is documented."}</Translate>
          </>
        ),
      },
    ],
  },
];

function RelayCard({ option }) {
  return (
    <article className="relaycard">
      <h4>{option.name}</h4>
      <a className="version" href={option.versionUrl}>{option.version}</a>
      <p className="status">{option.status}</p>
      <p>{option.summary}</p>
      <dl>
        {option.details.map((detail) => (
          <div key={detail.label}>
            <dt>{detail.label}</dt>
            <dd>{detail.content}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

// Snapshot bootstrapping and Mainnet signing are deliberately separate fields:
// support for one does not imply support for the other.
const MITHRIL_ROWS = [
  {
    name: "Cardano node (Haskell)",
    bootstrap: (
      <>
        <a href="https://mithril.network/doc/manual/getting-started/bootstrap-cardano-node/">
          <strong><Translate id="nodeDiversity.operator.mithril.cardano.bootstrapLink">Separate Mithril client</Translate></strong>
        </a>
        <br /><Translate id="nodeDiversity.operator.mithril.cardano.bootstrapDescription">Download and verify the snapshot with the Mithril client, then restore the node database.</Translate>
        <br /><strong><Translate id="nodeDiversity.operator.mithril.standaloneLabel">Standalone Mithril client:</Translate></strong> <Translate id="nodeDiversity.operator.mithril.cardano.standalone">Documented.</Translate>
      </>
    ),
    signer: (
      <>
        <a href="https://mithril.network/doc/manual/operate/run-signer-node/">
          <strong><Translate id="nodeDiversity.operator.mithril.cardano.signerLink">Documented production setup</Translate></strong>
        </a>
        <br /><Translate id="nodeDiversity.operator.mithril.cardano.signerDescription">The signer runs alongside the block producer.</Translate>
      </>
    ),
  },
  {
    name: "Amaru",
    bootstrap: (
      <>
        <a href="https://github.com/pragma-org/amaru/blob/v10.11.20261217/docs/BOOTSTRAP.md">
          <strong><Translate id="nodeDiversity.operator.mithril.amaru.bootstrapLink">Amaru bootstrap workflow</Translate></strong>
        </a>
        <br /><Translate id="nodeDiversity.operator.mithril.amaru.bootstrapDescription">Use Amaru’s bootstrap tooling to fetch Mithril data and initialize its store. The documented workflow can resume.</Translate>
        <br /><strong><Translate id="nodeDiversity.operator.mithril.standaloneLabel">Standalone Mithril client:</Translate></strong>{" "}
        <Translate id="nodeDiversity.operator.mithril.amaru.standalone" values={{ snapshots: <a href="https://amaru.global/user-guide/quickstart/"><Translate id="nodeDiversity.operator.mithril.amaru.snapshots">its own snapshots</Translate></a> }}>{"Direct import not verified. Amaru uses {snapshots}."}</Translate>
      </>
    ),
    signer: <><strong><Translate id="nodeDiversity.operator.mithril.notVerified">Not publicly verified</Translate></strong><br /><Translate id="nodeDiversity.operator.mithril.noRoadmap">No public signer roadmap found.</Translate></>,
  },
  {
    name: "Bean",
    bootstrap: (
      <>
        <a href="https://github.com/zw3rk/bean/blob/master/docs/mithril.md">
          <strong><Translate id="nodeDiversity.operator.mithril.bean.bootstrapLink">Built-in download and verification</Translate></strong>
        </a>
        <br /><Translate id="nodeDiversity.operator.mithril.bean.bootstrapDescription">Bean downloads a Mithril snapshot itself and verifies it when the node starts.</Translate>
        <br /><strong><Translate id="nodeDiversity.operator.mithril.standaloneLabel">Standalone Mithril client:</Translate></strong> <Translate id="nodeDiversity.operator.mithril.bean.standalone">Not required by the documented workflow.</Translate>
      </>
    ),
    signer: (
      <>
        <a href="https://github.com/zw3rk/bean/blob/master/docs/mithril.md#run-the-mithril-signer">
          <strong><Translate id="nodeDiversity.operator.mithril.bean.signerLink">Signer documented inside the node</Translate></strong>
        </a>
        <br /><Translate id="nodeDiversity.operator.mithril.bean.signerDescription">The project says end-to-end verification across Mainnet, Preprod and Preview remains an open release item.</Translate>
      </>
    ),
  },
  {
    name: "Dingo",
    bootstrap: (
      <>
        <a href="https://docs.blinklabs.io/guides/dingo/007-bootstrap-and-data-maintenance/#bootstrap-from-mithril">
          <strong><Translate id="nodeDiversity.operator.mithril.dingo.bootstrapLink">Built-in download and import</Translate></strong>
        </a>
        <br /><Translate id="nodeDiversity.operator.mithril.dingo.bootstrapDescription" values={{ command: <code>dingo mithril sync</code> }}>{"Run {command} to download, verify and import the snapshot. It cleans up imported chunks as it goes and can resume an interrupted import."}</Translate>
        <br /><strong><Translate id="nodeDiversity.operator.mithril.standaloneLabel">Standalone Mithril client:</Translate></strong>{" "}
        <a href="https://docs.blinklabs.io/guides/dingo/007-bootstrap-and-data-maintenance/#load-an-immutabledb-from-a-local-or-remote-source">
          <Translate id="nodeDiversity.operator.mithril.dingo.standalone">Can import downloaded immutable blocks</Translate>
        </a>.
      </>
    ),
    signer: <><strong><Translate id="nodeDiversity.operator.mithril.notVerified">Not publicly verified</Translate></strong><br /><Translate id="nodeDiversity.operator.mithril.noRoadmap">No public signer roadmap found.</Translate></>,
  },
  {
    name: "Dugite",
    bootstrap: (
      <>
        <a href="https://github.com/michaeljfazio/dugite"><strong><Translate id="nodeDiversity.operator.mithril.dugite.bootstrapLink">Project import command</Translate></strong></a>
        <br /><Translate id="nodeDiversity.operator.mithril.dugite.bootstrapDescription">Run Dugite’s Mithril import workflow for Mainnet, Preview or Preprod.</Translate>
        <br /><strong><Translate id="nodeDiversity.operator.mithril.standaloneLabel">Standalone Mithril client:</Translate></strong>{" "}
        <Translate id="nodeDiversity.operator.mithril.dugite.standalone" values={{ workflow: <a href="https://github.com/michaeljfazio/dugite#quick-start"><Translate id="nodeDiversity.operator.mithril.dugite.workflow">Dugite’s import workflow</Translate></a> }}>{"Direct import not verified. Use {workflow}."}</Translate>
      </>
    ),
    signer: <><strong><Translate id="nodeDiversity.operator.mithril.notVerified">Not publicly verified</Translate></strong><br /><Translate id="nodeDiversity.operator.mithril.noRoadmap">No public signer roadmap found.</Translate></>,
  },
  {
    name: "Gerolamo",
    bootstrap: (
      <>
        <a href="https://github.com/HarmonicLabs/gerolamo"><strong><Translate id="nodeDiversity.operator.mithril.gerolamo.bootstrapLink">Import with a separate Mithril client</Translate></strong></a>
        <br /><Translate id="nodeDiversity.operator.mithril.gerolamo.bootstrapDescription">Gerolamo’s bootstrap command uses the external Mithril client to download and verify the snapshot before applying it.</Translate>
        <br /><strong><Translate id="nodeDiversity.operator.mithril.standaloneLabel">Standalone Mithril client:</Translate></strong> <Translate id="nodeDiversity.operator.mithril.gerolamo.standalone">Documented. The bootstrap command calls the external client.</Translate>
      </>
    ),
    signer: <><strong><Translate id="nodeDiversity.operator.mithril.notVerified">Not publicly verified</Translate></strong><br /><Translate id="nodeDiversity.operator.mithril.noRoadmap">No public signer roadmap found.</Translate></>,
  },
];

function MithrilRow({ row }) {
  return (
    <tr>
      <th scope="row">{row.name}</th>
      <td><span className="mithril-mobile-label" aria-hidden="true"><Translate id="nodeDiversity.operator.mithril.snapshotLabel">Snapshot setup</Translate></span>{row.bootstrap}</td>
      <td><span className="mithril-mobile-label" aria-hidden="true"><Translate id="nodeDiversity.operator.mithril.signerLabel">Mainnet signer</Translate></span>{row.signer}</td>
    </tr>
  );
}

/** Operator-focused relay and Mithril documentation comparison. */
export default function OperatorGuideContent() {
  return (
    <section id="operator-guide" className="section wrap" aria-labelledby="operator-guide-title">
      <div className="heading">
        <div><p className="eyebrow"><Translate id="nodeDiversity.operator.eyebrow">FOR STAKE POOL OPERATORS</Translate></p><h1 id="operator-guide-title"><Translate id="nodeDiversity.operator.title">Operator guide</Translate></h1></div>
        <p><Translate id="nodeDiversity.operator.description">Compare relay options and check what a client switch would mean for Mithril bootstrapping and signing.</Translate></p>
      </div>

      <details className="guide-choice" open>
        <summary><span><Translate id="nodeDiversity.operator.relay.summary">Try a different relay</Translate></span><small><Translate id="nodeDiversity.operator.relay.summaryDetail">Compare clients, monitor the relay and switch back</Translate></small></summary>
        <section id="relay" className="guide-body">
          <div className="heading">
            <div><h3><Translate id="nodeDiversity.operator.relay.title">Compare relay options</Translate></h3></div>
            <p><Translate id="nodeDiversity.operator.relay.description">Pick a node to try beside your existing relay. This comparison is about following and sharing the chain. It does not assess block production.</Translate></p>
          </div>
          <div className="panel">
            <div className="toolbar relaybar"><strong><Translate id="nodeDiversity.operator.relay.guidance">Project guidance</Translate></strong><span className="label">{REVIEW_LABEL}</span></div>
            <p className="relay-context"><Translate id="nodeDiversity.operator.relay.context">These are documented options, not PRAGMA test results or mainnet recommendations. Where a release is listed, it identifies the version reviewed.</Translate></p>
            <div className="relaycards">{RELAY_OPTIONS.map((option) => <RelayCard key={option.name} option={option} />)}</div>
            <p className="relay-context relay-end"><strong><Translate id="nodeDiversity.operator.relay.keepTools">If you’re only adding a relay, tools connected to your existing node can stay there. “Not verified” doesn’t mean incompatible.</Translate></strong></p>
            <aside className="relay-context relay-experimental">
              <h4><Translate id="nodeDiversity.operator.relay.experimentalTitle">Experimental relay option</Translate></h4>
              <p><Translate id="nodeDiversity.operator.relay.experimental" values={{ gerolamo: <a href="https://github.com/HarmonicLabs/gerolamo#quick-start">Gerolamo</a> }}>{"{gerolamo} documents a TypeScript node and relay with Preprod and Mainnet startup commands. Its documentation describes limits to validation, so treat it as an experiment, not a replacement for a pool’s relay."}</Translate></p>
            </aside>
            <p className="relay-context relay-end"><Translate id="nodeDiversity.operator.relay.more" values={{ directory: <Link to="/node-diversity/clients/#node-directory"><Translate id="nodeDiversity.operator.relay.more.directory">node directory</Translate></Link>, conformance: <Link to="/node-diversity/conformance/#evidence"><Translate id="nodeDiversity.operator.relay.more.conformance">conformance results</Translate></Link> }}>{"Find more projects in the {directory} and see {conformance} separately."}</Translate></p>
          </div>
          <div className="relayfoot">
            <article className="panel">
              <h4><Translate id="nodeDiversity.operator.cost.title">What does it cost to run?</Translate></h4>
              <p><Translate id="nodeDiversity.operator.cost.description">Projects publish different kinds of Mainnet hardware guidance. These figures are not measurements under a shared workload, but they show what an operator may need to provision.</Translate></p>
              <div
                className="tablebox"
                tabIndex={0}
                role="region"
                aria-label={translate({ id: "nodeDiversity.operator.cost.tableLabel", message: "Published Mainnet relay hardware guidance and measurements" })}
              >
                <table className="cost-table">
                  <thead>
                    <tr>
                      <th scope="col"><Translate id="nodeDiversity.operator.cost.client">Client</Translate></th>
                      <th scope="col"><Translate id="nodeDiversity.operator.cost.compute">CPU and memory</Translate></th>
                      <th scope="col"><Translate id="nodeDiversity.operator.cost.storage">Storage</Translate></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row"><a href="https://developers.cardano.org/docs/operate-a-stake-pool/node-operations/installing-cardano-node/">Cardano node</a></th>
                      <td><Translate id="nodeDiversity.operator.cost.cardanoCompute">2 cores and 24 GB free RAM</Translate></td>
                      <td><Translate id="nodeDiversity.operator.cost.cardanoStorage">300 GB minimum; 500 GB or more recommended</Translate></td>
                    </tr>
                    <tr>
                      <th scope="row"><a href="https://github.com/pragma-org/amaru/releases/tag/v10.11.20261217">Amaru</a></th>
                      <td><Translate id="nodeDiversity.operator.cost.amaruCompute">2 or more cores at 2 GHz; 2 GiB RAM</Translate></td>
                      <td><Translate id="nodeDiversity.operator.cost.amaruStorage">20 GiB after bootstrap without full chain history; up to 300 GiB as history is added</Translate></td>
                    </tr>
                    <tr>
                      <th scope="row"><a href="https://github.com/zw3rk/bean/blob/master/docs/networks.md#memory">Bean</a></th>
                      <td><Translate id="nodeDiversity.operator.cost.beanCompute">CPU not specified; 16 GB RAM</Translate></td>
                      <td><Translate id="nodeDiversity.operator.cost.beanStorage">A few hundred GB with full history</Translate></td>
                    </tr>
                    <tr>
                      <th scope="row"><a href="https://github.com/blinklabs-io/dingo#network-sync-and-runtime-usage">Dingo</a></th>
                      <td><Translate id="nodeDiversity.operator.cost.dingoCompute">Mainnet Core peak: 2 cores and under 16 GB RAM</Translate></td>
                      <td><Translate id="nodeDiversity.operator.cost.dingoStorage">Measured under 256 GB with full history</Translate></td>
                    </tr>
                    <tr>
                      <th scope="row">Dugite</th>
                      <td colSpan={2}><Translate id="nodeDiversity.operator.cost.dugite">No published Mainnet relay minimum verified.</Translate></td>
                    </tr>
                    <tr>
                      <th scope="row"><a href="https://yggdrasil-node.github.io/Cardano-node/manual/installation/">Yggdrasil</a></th>
                      <td><Translate id="nodeDiversity.operator.cost.yggdrasilCompute">4 or more cores; 16 GB RAM</Translate></td>
                      <td><Translate id="nodeDiversity.operator.cost.yggdrasilStorage">500 GB SSD</Translate></td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="relay-end"><Translate id="nodeDiversity.operator.cost.note">Monthly hosting cost depends on provider, region, bandwidth, architecture, and retained history. No comparable published monthly cost was found across all six clients, so this page does not present a dollar ranking.</Translate></p>
            </article>
            <article className="panel">
              <h4><Translate id="nodeDiversity.operator.try.title">Try it without switching over</Translate></h4>
              <ol>
                <li><Translate id="nodeDiversity.operator.try.keep">Keep your current producer and relay unchanged. Set up the candidate as a separate relay.</Translate></li>
                <li><Translate id="nodeDiversity.operator.try.monitor">Watch chain tip and peer health before relying on the candidate. Compare its view against your existing relay.</Translate></li>
                <li><Translate id="nodeDiversity.operator.try.restore">If you route traffic to it later, keep your original relay available. To switch back, restore the original peer configuration and verify the producer can still reach its relays.</Translate></li>
              </ol>
              <a href="https://developers.cardano.org/docs/operators/basics/stake-pool-networking/"><Translate id="nodeDiversity.operator.try.topology">Review Cardano relay topology</Translate></a>
              <p className="relay-end"><Link to="/node-diversity/conformance/#evidence"><Translate id="nodeDiversity.operator.try.conformance">See conformance results separately</Translate></Link></p>
            </article>
          </div>
        </section>
      </details>

      <details className="guide-choice">
        <summary><span><Translate id="nodeDiversity.operator.mithril.summary">Check Mithril compatibility</Translate></span><small><Translate id="nodeDiversity.operator.mithril.summaryDetail">Snapshot bootstrapping and Mainnet signing</Translate></small></summary>
        <section id="mithril" className="guide-body mithril-section" aria-labelledby="mithril-title">
          <div className="heading">
            <div><h3 id="mithril-title"><Translate id="nodeDiversity.operator.mithril.title">Mithril compatibility</Translate></h3></div>
            <p><Translate id="nodeDiversity.operator.mithril.description">Starting a node from a snapshot and contributing signatures are two different things. The table shows how each node loads a snapshot and, separately, whether Mainnet signing with it is documented.</Translate></p>
          </div>
          <div className="panel">
            <div className="toolbar relaybar"><strong><Translate id="nodeDiversity.operator.mithril.comparison">Client comparison</Translate></strong><span className="label">{REVIEW_LABEL}</span></div>
            <p className="relay-context"><strong><Translate id="nodeDiversity.operator.mithril.relayQuestion">Trying a different Cardano relay?</Translate></strong>{" "}<Translate id="nodeDiversity.operator.mithril.relayContext" values={{ mithril: <a href="https://mithril.network/doc/mithril/advanced/mithril-network/architecture/">Mithril relay</a> }}>{"You can leave the existing block producer and signer in place. Keep the signer’s separate {mithril} connection working. Replacing the block producer is a different change."}</Translate></p>
            <div className="tablebox" tabIndex={0} role="region" aria-label={translate({ id: "nodeDiversity.operator.mithril.tableLabel", message: "Mithril compatibility by Cardano node" })}>
              <table className="mithril-table" aria-describedby="mithril-evidence">
                <thead><tr><th scope="col"><Translate id="nodeDiversity.operator.mithril.node">Node implementation</Translate></th><th scope="col"><Translate id="nodeDiversity.operator.mithril.bootstrap">How to bootstrap from a snapshot</Translate></th><th scope="col"><Translate id="nodeDiversity.operator.mithril.signer">Works with a Mithril signer on Mainnet</Translate></th></tr></thead>
                <tbody>{MITHRIL_ROWS.map((row) => <MithrilRow key={row.name} row={row} />)}</tbody>
              </table>
            </div>
            <p className="relay-context relay-end" id="mithril-evidence"><Translate id="nodeDiversity.operator.mithril.disclaimer">This is a documentation check, not an adoption count or a Mainnet readiness rating. “Not publicly verified” does not mean incompatible. Projects not shown have no assessment in this table.</Translate></p>
          </div>
        </section>
      </details>
      <p className="note hero-actions"><Link to="/node-diversity/app-backends/"><Translate id="nodeDiversity.operator.appsLink">Compare app backends</Translate></Link></p>
    </section>
  );
}
