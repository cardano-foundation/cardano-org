/* eslint-disable jsx-a11y/no-noninteractive-tabindex -- scrollable data regions must be keyboard focusable */
import React from "react";
import Link from "@docusaurus/Link";
import Translate, { translate } from "@docusaurus/Translate";
import NodeDiversitySite from "@site/src/components/NodeDiversity/Site";

export default function NodeDirectory() {
  return (
    <NodeDiversitySite title={translate({ id: "nodeDiversity.directory.metaTitle", message: "Node directory · Cardano Node Diversity" })} active="clients">
      <main id="main">
        <section id="node-directory" className="section wrap" aria-labelledby="directory-title">
          <div className="heading">
            <div>
              <h1 id="directory-title"><Translate id="nodeDiversity.directory.title">Node directory</Translate></h1>
            </div>
            <p>
              <Translate id="nodeDiversity.directory.description">Public full node implementations and projects working toward one. A project doesn’t need to produce a mainnet block to be listed.</Translate>
            </p>
          </div>
          <div className="panel directory-panel">
            <p className="relay-context">
              <Translate id="nodeDiversity.directory.context" values={{ cardanoNode: <a href="https://github.com/IntersectMBO/cardano-node">Haskell cardano-node</a> }}>{"Alphabetical by project. Block-production status comes from the automatically refreshed KleioScan evidence; other entries are tied to the project documentation linked in this directory. The {cardanoNode} is the reference implementation, not an alternative."}</Translate>
            </p>
            <div className="tablebox" tabIndex={0} role="region" aria-label={translate({ id: "nodeDiversity.directory.table.label", message: "Alternative Cardano node directory" })}>
              <table className="node-directory">
                <thead>
                  <tr>
                    <th scope="col"><Translate id="nodeDiversity.directory.table.project">Project</Translate></th>
                    <th scope="col"><Translate id="nodeDiversity.directory.table.language">Language</Translate></th>
                    <th scope="col"><Translate id="nodeDiversity.directory.table.documented">What’s documented</Translate></th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row"><a href="https://github.com/pragma-org/amaru">Amaru</a></th>
                    <td>Rust</td>
                    <td><Translate id="nodeDiversity.directory.amaru" values={{ mainnet: <Link to="/node-diversity/?network=mainnet#producer-signals">Mainnet</Link> }}>{"Producer signal observed on {mainnet}."}</Translate></td>
                  </tr>
                  <tr>
                    <th scope="row"><a href="https://github.com/zw3rk/bean">Bean (cardano-bean)</a></th>
                    <td>Java</td>
                    <td>
                      <Translate id="nodeDiversity.directory.bean" values={{ license: <a href="https://github.com/zw3rk/bean/blob/master/LICENSE">Apache-2.0 license</a>, mainnet: <Link to="/node-diversity/?network=mainnet#producer-signals">Mainnet</Link> }}>{"Open source under the {license}. Producer signal observed on {mainnet}."}</Translate>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row"><a href="https://github.com/blinklabs-io/dingo">Dingo</a></th>
                    <td>Go</td>
                    <td>
                      <Translate id="nodeDiversity.directory.dingo.signals" values={{ mainnet: <Link to="/node-diversity/?network=mainnet#producer-signals">Mainnet</Link>, preview: <Link to="/node-diversity/?network=preview#producer-signals">Preview</Link>, preprod: <Link to="/node-diversity/?network=preprod#producer-signals">Preprod</Link>, musashi: <Link to="/node-diversity/?network=musashi#producer-signals">Musashi</Link> }}>{"Observed block signals: {mainnet}, {preview}, {preprod}, and {musashi} snapshots."}</Translate>
                      <br />
                      <Translate id="nodeDiversity.directory.dingo.setups" values={{ guide: <a href="https://docs.blinklabs.io/guides/dingo/005-node-configuration/#choose-a-node-role"><Translate id="nodeDiversity.directory.dingo.setups.link">Three documented setups</Translate></a>, relay: <strong><Translate id="nodeDiversity.directory.dingo.setups.relay">relay</Translate></strong>, api: <strong><Translate id="nodeDiversity.directory.dingo.setups.api">API node</Translate></strong>, producer: <strong><Translate id="nodeDiversity.directory.dingo.setups.producer">block producer</Translate></strong> }}>{"{guide}: {relay} with Core storage, {api} with API storage for indexed queries, and {producer} with Core storage and forging enabled."}</Translate>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row"><a href="https://github.com/michaeljfazio/dugite">Dugite</a></th>
                    <td>Rust</td>
                    <td><Translate id="nodeDiversity.directory.dugite">Experimental full node, formerly Torsten. The project says ledger validation is incomplete.</Translate></td>
                  </tr>
                  <tr>
                    <th scope="row"><a href="https://github.com/HarmonicLabs/gerolamo">Gerolamo</a></th>
                    <td>TypeScript</td>
                    <td>
                      <Translate id="nodeDiversity.directory.gerolamo" values={{ setup: <a href="https://github.com/HarmonicLabs/gerolamo#quick-start"><Translate id="nodeDiversity.directory.gerolamo.setup">Mainnet and Preprod setup documented</Translate></a>, preprod: <Link to="/node-diversity/?network=preprod#producer-signals">Preprod</Link>, cip: <a href="https://cips.cardano.org/cip/CIP-0203">CIP-0203</a> }}>{"Experimental TypeScript node and relay with {setup}. Producer signal observed on {preprod}; {cip} records historical Mainnet signaling."}</Translate>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row"><a href="https://github.com/KD5UJC-XYZ/scarab">Scarab</a></th>
                    <td>Scala 3</td>
                    <td><Translate id="nodeDiversity.directory.scarab">Pre-release node with testnet block production and Mainnet chain following documented.</Translate></td>
                  </tr>
                  <tr>
                    <th scope="row"><a href="https://github.com/scalus3/scalus-node">Scalus Node</a></th>
                    <td>Scala 3</td>
                    <td><Translate id="nodeDiversity.directory.scalus">JVM and JavaScript node project. Mainnet production not verified here.</Translate></td>
                  </tr>
                  <tr>
                    <th scope="row"><a href="https://github.com/clawdano/stretto">Stretto</a></th>
                    <td>Scala 3</td>
                    <td><Translate id="nodeDiversity.directory.stretto">Full node project with chain sync documented on Mainnet, Preprod and Preview, plus relay operation.</Translate></td>
                  </tr>
                  <tr>
                    <th scope="row"><a href="https://www.tsunagi.tech/">TSUNAGI</a></th>
                    <td>Zig</td>
                    <td>
                      <Translate id="nodeDiversity.directory.tsunagi" values={{ preview: <a href="https://www.tsunagi.tech/"><Translate id="nodeDiversity.directory.tsunagi.preview">Preview block production documented by the project</Translate></a>, mainnet: <Link to="/news/2026-11-22-intersect-weekly-update/"><Translate id="nodeDiversity.directory.tsunagi.mainnet">Intersect has reported Mainnet blocks</Translate></Link> }}>{"{preview}. {mainnet}; the project says Mainnet qualification is underway."}</Translate>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row"><a href="https://github.com/yggdrasil-node/Cardano-node">Yggdrasil</a></th>
                    <td>Rust</td>
                    <td>
                      <Translate id="nodeDiversity.directory.yggdrasil" values={{ guide: <a href="https://yggdrasil-node.github.io/Cardano-node/manual/quick-start/"><Translate id="nodeDiversity.directory.yggdrasil.guide">Mainnet relay guide</Translate></a> }}>{"Full node project with a {guide}, working toward parity with the Haskell reference."}</Translate>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <aside className="note">
              <strong><Translate id="nodeDiversity.directory.dolos.title" values={{ dolos: <a href="https://docs.txpipe.io/dolos/what">Dolos</a> }}>{"Data node for apps: {dolos}."}</Translate></strong>{" "}
              <Translate id="nodeDiversity.directory.dolos.description" values={{ comparison: <Link to="/node-diversity/app-backends/#run-a-node"><Translate id="nodeDiversity.directory.dolos.comparison">Compare its app backend capabilities</Translate></Link> }}>{"TxPipe’s data node follows the chain and serves app queries. It is not a stake pool block producer. {comparison}."}</Translate>
            </aside>
            <details className="producer-method">
              <summary><Translate id="nodeDiversity.directory.related.title">Other related node projects</Translate></summary>
              <p>
                <Translate
                  id="nodeDiversity.directory.related.description"
                  values={{
                    yano: <a href="https://getyano.dev/">Yano</a>,
                    razor: <a href="https://developers.cardano.org/blog/2026-04-10-media-cardano-developer-office-hours/">Razor</a>,
                    turbo: <a href="https://github.com/r2rationality/turbocardano">TurboCardano</a>,
                  }}
                >
                  {"{yano} and {razor} are documented as data nodes. {turbo} documents an implementation of key node components and a mainnet proxy. We list them separately rather than treating them as full block producers."}
                </Translate>
              </p>
            </details>
            <p className="relay-context relay-end">
              <Translate id="nodeDiversity.directory.disclaimer">Being listed does not mean a client is recommended for production. The epoch chart counts only blocks with signals we could attribute for that period.</Translate>
            </p>
          </div>
        </section>
      </main>
    </NodeDiversitySite>
  );
}
