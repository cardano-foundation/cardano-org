/* eslint-disable jsx-a11y/no-noninteractive-tabindex -- scrollable data regions must be keyboard focusable */
import React from "react";
import Translate, { translate } from "@docusaurus/Translate";

const STATUS = {
  separateService: translate({ id: "nodeDiversity.apps.status.separateService", message: "Separate service" }),
  notVerified: translate({ id: "nodeDiversity.apps.status.notVerified", message: "Not verified" }),
  apiMode: translate({ id: "nodeDiversity.apps.status.apiMode", message: "Built in · API mode" }),
  miniKupo: translate({ id: "nodeDiversity.apps.status.miniKupo", message: "Built in · Mini-Kupo" }),
  expanding: translate({ id: "nodeDiversity.apps.status.expanding", message: "Built in · expanding support" }),
  supported: translate({ id: "nodeDiversity.apps.status.supported", message: "Supported" }),
  indexer: translate({ id: "nodeDiversity.apps.status.indexer", message: "Separate indexer needed" }),
  explorer: translate({ id: "nodeDiversity.apps.status.explorer", message: "Built in · explorer index" }),
  dataIndexes: translate({ id: "nodeDiversity.apps.status.dataIndexes", message: "Built in · data indexes" }),
  appService: translate({ id: "nodeDiversity.apps.status.appService", message: "Separate service for app API" }),
  notAvailable: translate({ id: "nodeDiversity.apps.status.notAvailable", message: "Not available" }),
  httpOrRpc: translate({ id: "nodeDiversity.apps.status.httpOrRpc", message: "Built in · HTTP or UTxO RPC" }),
  enableApi: translate({ id: "nodeDiversity.apps.status.enableApi", message: "Built in · enable an API" }),
  separateIndexer: translate({ id: "nodeDiversity.apps.status.separateIndexer", message: "Separate indexer" }),
  localIndex: translate({ id: "nodeDiversity.apps.status.localIndex", message: "Built in · local index" }),
  indexedQueries: translate({ id: "nodeDiversity.apps.status.indexedQueries", message: "Built in · indexed queries" }),
  explorerRequired: translate({ id: "nodeDiversity.apps.status.explorerRequired", message: "Local explorer index required" }),
  retention: translate({ id: "nodeDiversity.apps.status.retention", message: "Depends on retention mode" }),
  enableHttp: translate({ id: "nodeDiversity.apps.status.enableHttp", message: "Built in · enable HTTP service" }),
  nodeBootstrap: translate({ id: "nodeDiversity.apps.status.nodeBootstrap", message: "Node bootstrap documented" }),
  databaseRestore: translate({ id: "nodeDiversity.apps.status.databaseRestore", message: "Database restore documented" }),
  indexRebuild: translate({ id: "nodeDiversity.apps.status.indexRebuild", message: "Bootstrap and index rebuild documented" }),
  snapshotBootstrap: translate({ id: "nodeDiversity.apps.status.snapshotBootstrap", message: "Snapshot bootstrap documented" }),
};

// These labels sit inside links passed to larger translated sentences, so
// they need their own ids rather than remaining fixed English fragments.
const LINK_LABELS = {
  kupoApi: translate({ id: "nodeDiversity.apps.link.kupoApi", message: "Kupo-compatible API" }),
  kupoRoutes: translate({ id: "nodeDiversity.apps.link.kupoRoutes", message: "Kupo-compatible routes" }),
  ogmiosCompatibility: translate({ id: "nodeDiversity.apps.link.ogmiosCompatibility", message: "Ogmios compatibility via the node socket" }),
  indexedTransactions: translate({ id: "nodeDiversity.apps.link.indexedTransactions", message: "Indexes historical transactions" }),
  indexedHistory: translate({ id: "nodeDiversity.apps.link.indexedHistory", message: "Indexes transaction and address history" }),
  addressAssetIndexes: translate({ id: "nodeDiversity.apps.link.addressAssetIndexes", message: "Address and asset indexes" }),
  realRequest: translate({ id: "nodeDiversity.apps.link.realRequest", message: "See a real request" }),
  rawBlockReads: translate({ id: "nodeDiversity.apps.link.rawBlockReads", message: "Mini Blockfrost and raw block reads" }),
  exampleLimits: translate({ id: "nodeDiversity.apps.link.exampleLimits", message: "Example and coverage limits" }),
  miniBlockfrostSubset: translate({ id: "nodeDiversity.apps.link.miniBlockfrostSubset", message: "Mini Blockfrost subset" }),
  releaseNotes: translate({ id: "nodeDiversity.apps.link.releaseNotes", message: "release notes" }),
  storageMode: translate({ id: "nodeDiversity.apps.link.storageMode", message: "Check storage mode" }),
  transactionHistory: translate({ id: "nodeDiversity.apps.link.transactionHistory", message: "Transaction and address history" }),
  retentionModes: translate({ id: "nodeDiversity.apps.link.retentionModes", message: "Ledger only, sliding history and full archive" }),
  submissionOptions: translate({ id: "nodeDiversity.apps.link.submissionOptions", message: "Ogmios or Submit API" }),
  utxoSubmission: translate({ id: "nodeDiversity.apps.link.utxoSubmission", message: "UTxO RPC submission" }),
  httpSubmission: translate({ id: "nodeDiversity.apps.link.httpSubmission", message: "HTTP submission endpoint" }),
  miniBlockfrostSubmission: translate({ id: "nodeDiversity.apps.link.miniBlockfrostSubmission", message: "Mini Blockfrost submission" }),
  certifiedSnapshot: translate({ id: "nodeDiversity.apps.link.certifiedSnapshot", message: "Certified Mithril snapshot" }),
  bootstrapRestore: translate({ id: "nodeDiversity.apps.link.bootstrapRestore", message: "Bootstrap and restore" }),
  snapshotRestore: translate({ id: "nodeDiversity.apps.link.snapshotRestore", message: "Snapshot and restore" }),
  explorerRebuild: translate({ id: "nodeDiversity.apps.link.explorerRebuild", message: "rebuilding the explorer index" }),
};

// Status is visually prominent, while the adjacent evidence describes the
// exact reviewed capability and links to its source.
function Capability({ status, children }) {
  return <><strong>{status}</strong>{children}</>;
}

/** App-facing API and indexing comparison tied to explicitly reviewed releases. */
export default function AppBackendsContent() {
  return (
    <section id="run-a-node" className="section app-guide" aria-labelledby="run-app-title">
      <div className="heading">
        <div><p className="eyebrow"><Translate id="nodeDiversity.apps.eyebrow">FOR APP AND INFRASTRUCTURE TEAMS</Translate></p><h1 id="run-app-title"><Translate id="nodeDiversity.apps.title">App backends</Translate></h1></div>
        <p><Translate id="nodeDiversity.apps.description">Start with the request your app needs to make. A node that can follow the chain may still need an indexer or API layer to answer it.</Translate></p>
      </div>

      <div className="panel app-compare">
        <div className="toolbar relaybar">
          <strong><Translate id="nodeDiversity.apps.comparisonTitle">Same tasks, five setups</Translate></strong>
          <span className="label"><Translate id="nodeDiversity.apps.reviewed">LAST REVIEWED DEC 20, 2026 · SOURCES MONITORED AUTOMATICALLY</Translate></span>
        </div>
        <p className="relay-context">
          <Translate id="nodeDiversity.apps.intro" values={{ dolos: <a href="https://docs.txpipe.io/dolos/what">Dolos</a> }}>
            {"Cardano node pairs with separate tools for many app queries. Dingo and Gerolamo document APIs with different indexing requirements. {dolos} is a dedicated data node for serving app queries, not a block producer. Amaru documents HTTP submission and node recovery in the release reviewed."}
          </Translate>
        </p>
        <p className="scrollhint" id="app-scroll-hint"><Translate id="nodeDiversity.apps.scroll">Scroll sideways to compare all five setups. The task column stays in view.</Translate></p>

        <div className="tablebox" role="region" aria-label={translate({ id: "nodeDiversity.apps.table.label", message: "App backend capabilities by client" })} aria-describedby="app-scroll-hint" tabIndex={0}>
          <table className="app-matrix">
            <thead>
              <tr>
                <th scope="col"><Translate id="nodeDiversity.apps.table.need">What my app needs</Translate></th>
                <th scope="col">Cardano node</th>
                <th scope="col">Amaru</th>
                <th scope="col">Dingo</th>
                <th scope="col">Gerolamo</th>
                <th scope="col">Dolos <small><Translate id="nodeDiversity.apps.table.dataNode">Data node</Translate></small></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Kupo</th>
                <td><Capability status={STATUS.separateService}> <Translate id="nodeDiversity.apps.kupo.cardano" values={{ kupo: <a href="https://github.com/CardanoSolutions/kupo">Kupo</a> }}>{"Run {kupo} against Cardano node."}</Translate></Capability></td>
                <td><Capability status={STATUS.notVerified}> <Translate id="nodeDiversity.apps.kupo.amaru">No working setup was verified in the reviewed release.</Translate></Capability></td>
                <td><Capability status={STATUS.apiMode}> <Translate id="nodeDiversity.apps.kupo.dingo" values={{ api: <a href="https://github.com/blinklabs-io/dingo/blob/v0.100.0/README.md">{LINK_LABELS.kupoApi}</a> }}>{"Enable Dingo’s {api}."}</Translate></Capability></td>
                <td><Capability status={STATUS.notVerified} /></td>
                <td><Capability status={STATUS.miniKupo}> <Translate id="nodeDiversity.apps.kupo.dolos" values={{ routes: <a href="https://docs.txpipe.io/dolos/architecture/serving-layer">{LINK_LABELS.kupoRoutes}</a> }}>{"{routes} for UTxO patterns, datums and scripts."}</Translate></Capability></td>
              </tr>
              <tr>
                <th scope="row">Ogmios</th>
                <td><Capability status={STATUS.separateService}> <Translate id="nodeDiversity.apps.ogmios.cardano" values={{ ogmios: <a href="https://developers.cardano.org/tools/ogmios/">Ogmios</a> }}>{"Run {ogmios} against the node socket."}</Translate></Capability></td>
                <td><Capability status={STATUS.notVerified}> <Translate id="nodeDiversity.apps.ogmios.amaru">No working setup was verified in the reviewed release.</Translate></Capability></td>
                <td><Capability status={STATUS.expanding}> <Translate id="nodeDiversity.apps.ogmios.dingo" values={{ ogmios: <a href="https://github.com/blinklabs-io/dingo/blob/v0.100.0/README.md">Ogmios v7</a> }}>{"{ogmios} in core and API modes. Most methods are supported; network queries and the ledger-state dump remain unavailable."}</Translate></Capability></td>
                <td><Capability status={STATUS.notVerified} /></td>
                <td><Capability status={STATUS.separateService}> <Translate id="nodeDiversity.apps.ogmios.dolos" values={{ compatibility: <a href="https://docs.txpipe.io/dolos/architecture/serving-layer">{LINK_LABELS.ogmiosCompatibility}</a> }}>{"TxPipe documents {compatibility}."}</Translate></Capability></td>
              </tr>
              <tr>
                <th scope="row">cardano-db-sync</th>
                <td><Capability status={STATUS.separateService}> <Translate id="nodeDiversity.apps.dbsync.cardano" values={{ dbsync: <a href="https://github.com/IntersectMBO/cardano-db-sync">cardano-db-sync</a> }}>{"{dbsync} follows Cardano node and writes to PostgreSQL."}</Translate></Capability></td>
                <td><Capability status={STATUS.notVerified} /></td>
                <td><Capability status={STATUS.supported}> <Translate id="nodeDiversity.apps.dbsync.dingo">Tested on Preview: Dingo 0.94.2 and db-sync 13.8.0.0 indexed through block 384.</Translate></Capability></td>
                <td><Capability status={STATUS.notVerified} /></td>
                <td><Capability status={STATUS.notVerified} /></td>
              </tr>
              <tr>
                <th scope="row"><Translate id="nodeDiversity.apps.row.indexing">Built-in indexing</Translate></th>
                <td><Capability status={STATUS.indexer}> <Translate id="nodeDiversity.apps.indexing.cardano">Use Kupo or cardano-db-sync for indexed app queries.</Translate></Capability></td>
                <td><Capability status={STATUS.notVerified}> <Translate id="nodeDiversity.apps.indexing.amaru">No built-in index for app queries was verified.</Translate></Capability></td>
                <td><Capability status={STATUS.apiMode}> <Translate id="nodeDiversity.apps.indexing.dingo" values={{ indexes: <a href="https://docs.blinklabs.io/guides/dingo/005-node-configuration/">{LINK_LABELS.indexedTransactions}</a> }}>{"{indexes}. Query through Blockfrost-compatible REST or other configured APIs."}</Translate></Capability></td>
                <td><Capability status={STATUS.explorer}> <Translate id="nodeDiversity.apps.indexing.gerolamo" values={{ indexes: <a href="https://github.com/HarmonicLabs/gerolamo#data-layers-ledger-vs-explorer-vs-block-store">{LINK_LABELS.indexedHistory}</a> }}>{"{indexes}; Mini Blockfrost serves a subset of routes."}</Translate></Capability></td>
                <td><Capability status={STATUS.dataIndexes}> <Translate id="nodeDiversity.apps.indexing.dolos" values={{ indexes: <a href="https://docs.txpipe.io/dolos/architecture/data-layer">{LINK_LABELS.addressAssetIndexes}</a> }}>{"{indexes} for UTxO lookups through its APIs; history depends on retention."}</Translate></Capability></td>
              </tr>
              <tr>
                <th scope="row"><Translate id="nodeDiversity.apps.row.readChain">Read chain tip or recent blocks</Translate></th>
                <td><Capability status={STATUS.appService}> <Translate id="nodeDiversity.apps.tip.cardano" values={{ ogmios: <a href="https://developers.cardano.org/tools/ogmios/">Ogmios</a> }}>{"{ogmios} exposes chain sync over JSON-RPC."}</Translate></Capability></td>
                <td><Capability status={STATUS.notAvailable}> <Translate id="nodeDiversity.apps.tip.amaru">No app-facing API for reading the tip or recent blocks was verified for this release.</Translate></Capability></td>
                <td><Capability status={STATUS.apiMode}> <Translate id="nodeDiversity.apps.tip.dingo" values={{ request: <a href="https://dingo.mainnet.blinklabs.cloud/api/v0/blocks/latest">{LINK_LABELS.realRequest}</a> }}>{"Blockfrost-compatible REST and UTxO RPC. {request}."}</Translate></Capability></td>
                <td><Capability status={STATUS.httpOrRpc}> <Translate id="nodeDiversity.apps.tip.gerolamo" values={{ reads: <a href="https://github.com/HarmonicLabs/gerolamo#http-api">{LINK_LABELS.rawBlockReads}</a> }}>{"{reads} are documented. Check the served tip against the network."}</Translate></Capability></td>
                <td><Capability status={STATUS.enableApi}> <Translate id="nodeDiversity.apps.tip.dolos" values={{ rpc: <a href="https://docs.txpipe.io/dolos/apis/grpc">UTxO RPC</a>, minibf: <a href="https://docs.txpipe.io/dolos/apis/minibf">Mini Blockfrost</a> }}>{"Use {rpc} or {minibf} for chain data. Check the retained window."}</Translate></Capability></td>
              </tr>
              <tr>
                <th scope="row"><Translate id="nodeDiversity.apps.row.findOutputs">Find outputs for an address or asset</Translate></th>
                <td><Capability status={STATUS.separateIndexer}> <Translate id="nodeDiversity.apps.outputs.cardano" values={{ kupo: <a href="https://developers.cardano.org/docs/get-started/infrastructure/overview/">Kupo</a> }}>{"{kupo} indexes the outputs your app needs."}</Translate></Capability></td>
                <td><Capability status={STATUS.notAvailable}> <Translate id="nodeDiversity.apps.outputs.amaru">No documented address or asset index API was verified for this release.</Translate></Capability></td>
                <td><Capability status={STATUS.apiMode}> <Translate id="nodeDiversity.apps.outputs.dingo" values={{ example: <a href="https://github.com/blinklabs-io/demo#indexed-output-history">{LINK_LABELS.exampleLimits}</a> }}>{"Kupo-compatible output queries or Blockfrost-compatible UTxO endpoints. {example}."}</Translate></Capability></td>
                <td><Capability status={STATUS.localIndex}> <Translate id="nodeDiversity.apps.outputs.gerolamo" values={{ minibf: <a href="https://github.com/HarmonicLabs/gerolamo#http-api">{LINK_LABELS.miniBlockfrostSubset}</a> }}>{"The {minibf} documents address UTxO and asset routes. Confirm the endpoint your app needs."}</Translate></Capability></td>
                <td><Capability status={STATUS.indexedQueries}> <Translate id="nodeDiversity.apps.outputs.dolos" values={{ indexes: <a href="https://docs.txpipe.io/dolos/architecture/data-layer">{LINK_LABELS.addressAssetIndexes}</a> }}>{"{indexes} support UTxO lookups. Confirm the API and endpoint your app needs."}</Translate></Capability></td>
              </tr>
              <tr>
                <th scope="row"><Translate id="nodeDiversity.apps.row.history">Look up historical transactions or balances</Translate></th>
                <td><Capability status={STATUS.separateIndexer}> <Translate id="nodeDiversity.apps.history.cardano" values={{ dbsync: <a href="https://developers.cardano.org/tools/cardano-db-sync/">cardano-db-sync</a> }}>{"{dbsync} stores chain history in PostgreSQL."}</Translate></Capability></td>
                <td><Capability status={STATUS.notAvailable}> <Translate id="nodeDiversity.apps.history.amaru" values={{ notes: <a href="https://github.com/pragma-org/amaru/releases/tag/v10.11.20261217">{LINK_LABELS.releaseNotes}</a> }}>{"No historical lookup API was verified. The {notes} document syncing history separately via Mithril, which is not a query API."}</Translate></Capability></td>
                <td><Capability status={STATUS.apiMode}> <Translate id="nodeDiversity.apps.history.dingo" values={{ storage: <a href="https://docs.blinklabs.io/guides/dingo/005-node-configuration/">{LINK_LABELS.storageMode}</a> }}>{"Indexed transactions and Mesh/Rosetta historical balance queries. {storage} and the range actually indexed."}</Translate></Capability></td>
                <td><Capability status={STATUS.explorerRequired}> <Translate id="nodeDiversity.apps.history.gerolamo" values={{ history: <a href="https://github.com/HarmonicLabs/gerolamo#data-layers-ledger-vs-explorer-vs-block-store">{LINK_LABELS.transactionHistory}</a> }}>{"{history} depend on index coverage. A historical balance API wasn’t verified."}</Translate></Capability></td>
                <td><Capability status={STATUS.retention}> <Translate id="nodeDiversity.apps.history.dolos" values={{ modes: <a href="https://docs.txpipe.io/dolos/what">{LINK_LABELS.retentionModes}</a> }}>{"{modes} preserve different data. Verify the historical query and range."}</Translate></Capability></td>
              </tr>
              <tr>
                <th scope="row"><Translate id="nodeDiversity.apps.row.submit">Submit a signed transaction</Translate></th>
                <td><Capability status={STATUS.appService}> <Translate id="nodeDiversity.apps.submit.cardano" values={{ options: <a href="https://developers.cardano.org/docs/get-started/infrastructure/overview/">{LINK_LABELS.submissionOptions}</a> }}>{"Use {options}. The node also accepts local submission via its socket."}</Translate></Capability></td>
                <td><Capability status={STATUS.enableHttp}> <Translate id="nodeDiversity.apps.submit.amaru" values={{ api: <a href="https://github.com/pragma-org/amaru/blob/v10.11.20261217/docs/SUBMIT_API.md">Submit API</a> }}>{"{api} sends to the local mempool."}</Translate></Capability></td>
                <td><Capability status={STATUS.apiMode}> <Translate id="nodeDiversity.apps.submit.dingo" values={{ rpc: <a href="https://github.com/blinklabs-io/demo#run-it">{LINK_LABELS.utxoSubmission}</a> }}>{"{rpc} when configured."}</Translate></Capability></td>
                <td><Capability status={STATUS.httpOrRpc}> <Translate id="nodeDiversity.apps.submit.gerolamo" values={{ endpoint: <a href="https://github.com/HarmonicLabs/gerolamo#http-api">{LINK_LABELS.httpSubmission}</a> }}>{"The {endpoint} accepts signed CBOR. UTxO RPC submission is also documented."}</Translate></Capability></td>
                <td><Capability status={STATUS.enableApi}> <Translate id="nodeDiversity.apps.submit.dolos" values={{ minibf: <a href="https://docs.txpipe.io/dolos/apis/minibf">{LINK_LABELS.miniBlockfrostSubmission}</a>, rpc: <a href="https://docs.txpipe.io/dolos/apis/grpc">UTxO RPC</a> }}>{"{minibf} and {rpc} are documented."}</Translate></Capability></td>
              </tr>
              <tr>
                <th scope="row"><Translate id="nodeDiversity.apps.row.restore">Restore after downtime</Translate></th>
                <td><Capability status={STATUS.nodeBootstrap}> <Translate id="nodeDiversity.apps.restore.cardano" values={{ snapshot: <a href="https://developers.cardano.org/docs/operate-a-stake-pool/node-operations/running-cardano/">{LINK_LABELS.certifiedSnapshot}</a> }}>{"{snapshot}. Catch the separate indexer up before serving app traffic."}</Translate></Capability></td>
                <td><Capability status={STATUS.nodeBootstrap}> <Translate id="nodeDiversity.apps.restore.amaru" values={{ restore: <a href="https://github.com/pragma-org/amaru/blob/v10.11.20261217/docs/BOOTSTRAP.md#bootstrap-snapshots">{LINK_LABELS.bootstrapRestore}</a> }}>{"{restore}. Check retained history and any app-facing index separately."}</Translate></Capability></td>
                <td><Capability status={STATUS.databaseRestore}> <Translate id="nodeDiversity.apps.restore.dingo" values={{ restore: <a href="https://docs.blinklabs.io/guides/dingo/007-bootstrap-and-data-maintenance/">{LINK_LABELS.snapshotRestore}</a> }}>{"{restore}. Check indexed reads after restoring."}</Translate></Capability></td>
                <td><Capability status={STATUS.indexRebuild}> <Translate id="nodeDiversity.apps.restore.gerolamo" values={{ rebuild: <a href="https://github.com/HarmonicLabs/gerolamo#data-layers-ledger-vs-explorer-vs-block-store">{LINK_LABELS.explorerRebuild}</a> }}>{"The project describes {rebuild} from the block store or a Mithril snapshot. Verify history coverage before serving reads."}</Translate></Capability></td>
                <td><Capability status={STATUS.snapshotBootstrap}> <Translate id="nodeDiversity.apps.restore.dolos" values={{ dolos: <a href="https://docs.txpipe.io/dolos/bootstrap/snapshot">Dolos snapshot</a>, mithril: <a href="https://docs.txpipe.io/dolos/bootstrap/mithril">Mithril</a> }}>{"Use a {dolos} or {mithril}. Verify the history restored before serving app traffic."}</Translate></Capability></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="app-explainer">
          <p className="relay-context">
            <Translate
              id="nodeDiversity.apps.note.configuration"
              values={{ amaru: <a href="https://github.com/pragma-org/amaru/releases/tag/v10.11.20261217">Amaru v10.11.20261217</a> }}
            >
              {"“Built in” can still require configuration. For {amaru}, “Not available” means no app-facing option could be verified in this release."}
            </Translate>
          </p>
          <p className="relay-context"><Translate id="nodeDiversity.apps.note.compatibility">Kupo and Ogmios entries may refer to built-in compatible APIs rather than the standalone services. The cardano-db-sync row refers only to the actual PostgreSQL service. “Not verified” is not “unsupported.”</Translate></p>
          <p className="relay-context"><strong><Translate id="nodeDiversity.apps.note.nodeTitle">cardano-node 11.2.4 compatibility note:</Translate></strong>{" "}<Translate id="nodeDiversity.apps.note.nodeDescription">node-to-client versions older than NodeToClientV_23 are no longer accepted. Use current compatible releases of Kupo, Ogmios, cardano-db-sync and other socket clients.</Translate></p>
        </div>
        <p className="relay-context relay-end"><Translate id="nodeDiversity.apps.disclaimer">This compares documented setups, not measured reliability, API parity or recovery time.</Translate></p>
      </div>

      <article className="panel app-checklist">
        <h2><Translate id="nodeDiversity.apps.checklist.title">Before pointing your app at it</Translate></h2>
        <ol>
          <li><Translate id="nodeDiversity.apps.checklist.compare">Try the same read against both backends on the same network.</Translate></li>
          <li><Translate id="nodeDiversity.apps.checklist.history">Check an older record as well as the chain tip. A healthy node can serve an index that is still catching up.</Translate></li>
          <li><Translate id="nodeDiversity.apps.checklist.restart">Restart your test setup and check how long it takes for the app’s reads to recover.</Translate></li>
        </ol>
        <a href="https://developers.cardano.org/docs/get-started/infrastructure/overview/"><Translate id="nodeDiversity.apps.checklist.guide">See Cardano’s guide to choosing an app backend</Translate></a>
      </article>
    </section>
  );
}
