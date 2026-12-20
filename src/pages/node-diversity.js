import React from "react";
import Link from "@docusaurus/Link";
import Translate, { translate } from "@docusaurus/Translate";
import NodeDiversitySite from "@site/src/components/NodeDiversity/Site";
import ProducerSignals, { MainnetSnapshot } from "@site/src/components/NodeDiversity/ProducerSignals";

export default function NodeDiversity() {
  return (
    <NodeDiversitySite title={translate({ id: "nodeDiversity.home.metaTitle", message: "Cardano Node Diversity" })}>
      <main id="main">
        <section className="hero wrap adoption-hero" id="why-diversity" aria-labelledby="why-title">
          <div>
            <p className="eyebrow"><Translate id="nodeDiversity.home.eyebrow">NETWORK RESILIENCE</Translate></p>
            <h1 id="why-title"><Translate id="nodeDiversity.home.title">A more diverse Cardano is a more resilient Cardano.</Translate></h1>
            <p className="lede">
              <Translate id="nodeDiversity.home.intro">
                When operators use different node clients, a bug in one implementation is less likely to disrupt the whole network. The goal is less reliance on any one client.
              </Translate>
            </p>
            <div className="hero-actions">
              <Link className="nd-button" to="#get-started">
                <Translate id="nodeDiversity.home.cta">Find a client to try</Translate>
              </Link>
            </div>
          </div>
          <MainnetSnapshot />
        </section>

        <div id="network-evidence" className="wrap" role="region" aria-label={translate({ id: "nodeDiversity.home.evidenceLabel", message: "Network evidence" })}>
          <section id="producer-signals" className="section" aria-labelledby="producer-title">
            <div className="heading">
              <div>
                <p className="eyebrow"><Translate id="nodeDiversity.home.production.eyebrow">BLOCK PRODUCTION</Translate></p>
                <h2 id="producer-title"><Translate id="nodeDiversity.home.production.title">Who’s producing blocks?</Translate></h2>
              </div>
              <p>
                <Translate id="nodeDiversity.home.production.description">
                  Share of blocks by producer signals and legacy header values. This is not a count of installed nodes or relays, and it does not measure stake share.
                </Translate>
              </p>
            </div>
            <ProducerSignals />
            <p className="relay-context">
              <Translate
                id="nodeDiversity.home.production.operatorLinks"
                values={{
                  relay: <Link to="/node-diversity/operator-guide/#relay"><Translate id="nodeDiversity.home.production.operatorLinks.relay">Run a relay</Translate></Link>,
                  mithril: <Link to="/node-diversity/operator-guide/#mithril"><Translate id="nodeDiversity.home.production.operatorLinks.mithril">check Mithril compatibility</Translate></Link>,
                }}
              >
                {"Operate a stake pool? {relay} or {mithril}."}
              </Translate>
            </p>
          </section>
        </div>

        <section id="get-started" className="section wrap" aria-labelledby="get-started-title">
          <div className="heading">
            <div>
              <p className="eyebrow"><Translate id="nodeDiversity.home.start.eyebrow">GET STARTED</Translate></p>
              <h2 id="get-started-title"><Translate id="nodeDiversity.home.start.title">How do you use Cardano?</Translate></h2>
            </div>
          </div>

          <div className="role-paths">
            <article className="panel role-path">
              <p className="eyebrow"><Translate id="nodeDiversity.home.operator.eyebrow">STAKE POOL OPERATOR</Translate></p>
              <h3><Translate id="nodeDiversity.home.operator.title">Try a second relay</Translate></h3>
              <p>
                <Translate id="nodeDiversity.home.operator.description">
                  Keep your producer as is while you compare relay options. Check Mithril signer compatibility before changing your production setup.
                </Translate>
              </p>
              <div className="hero-actions">
                <Link className="nd-button" to="/node-diversity/operator-guide/#relay">
                  <Translate id="nodeDiversity.home.operator.cta">See the relay guide</Translate>
                </Link>
                <Link to="/node-diversity/operator-guide/#mithril"><Translate id="nodeDiversity.home.operator.mithril">Mithril compatibility</Translate></Link>
              </div>
            </article>

            <article className="panel role-path">
              <p className="eyebrow"><Translate id="nodeDiversity.home.developer.eyebrow">APPLICATION DEVELOPER</Translate></p>
              <h3><Translate id="nodeDiversity.home.developer.title">Test a different backend</Translate></h3>
              <p>
                <Translate id="nodeDiversity.home.developer.description">
                  Compare the interfaces your app needs. Try one read or transaction workflow on Preview before changing production.
                </Translate>
              </p>
              <div className="hero-actions">
                <Link className="nd-button" to="/node-diversity/app-backends/">
                  <Translate id="nodeDiversity.home.developer.cta">Compare app backends</Translate>
                </Link>
              </div>
            </article>
          </div>

          <nav id="explore-evidence" className="explore-links" aria-labelledby="explore-evidence-title">
            <h3 id="explore-evidence-title"><Translate id="nodeDiversity.home.explore.title">Explore the evidence</Translate></h3>
            <ul className="evidence-links">
              <li>
                <Link to="/node-diversity/clients/">
                  <strong><Translate id="nodeDiversity.home.explore.directory.title">Node directory</Translate></strong>
                  <span><Translate id="nodeDiversity.home.explore.directory.description">See available clients and projects in development.</Translate></span>
                </Link>
              </li>
              <li>
                <Link to="/node-diversity/conformance/">
                  <strong><Translate id="nodeDiversity.home.explore.conformance.title">Conformance results</Translate></strong>
                  <span><Translate id="nodeDiversity.home.explore.conformance.description">Compare published test results across clients.</Translate></span>
                </Link>
              </li>
              <li>
                <Link to="/node-diversity/methodology/">
                  <strong><Translate id="nodeDiversity.home.explore.methodology.title">Methodology</Translate></strong>
                  <span><Translate id="nodeDiversity.home.explore.methodology.description">See how we count blocks and compare results.</Translate></span>
                </Link>
              </li>
            </ul>
          </nav>
        </section>
      </main>
    </NodeDiversitySite>
  );
}
