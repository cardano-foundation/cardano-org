import React from "react";
import Link from "@docusaurus/Link";
import Translate, { translate } from "@docusaurus/Translate";
import Layout from "@theme/Layout";
import "./styles.module.css";

// Cross-file data flow and review boundaries are documented in ../README.md.
const DESCRIPTION = translate({
  id: "nodeDiversity.site.description",
  message: "Help stake pool operators and app developers compare and try different Cardano node clients.",
});

const NAV_ITEMS = [
  {
    id: "production",
    label: translate({ id: "nodeDiversity.site.nav.production", message: "Block production" }),
    to: "/node-diversity/#producer-signals",
  },
  {
    id: "start",
    label: translate({ id: "nodeDiversity.site.nav.start", message: "Get started" }),
    to: "/node-diversity/#get-started",
  },
  {
    id: "clients",
    label: translate({ id: "nodeDiversity.site.nav.clients", message: "Node directory" }),
    to: "/node-diversity/clients/",
  },
  {
    id: "conformance",
    label: translate({ id: "nodeDiversity.site.nav.conformance", message: "Conformance results" }),
    to: "/node-diversity/conformance/",
  },
  {
    id: "methodology",
    label: translate({ id: "nodeDiversity.site.nav.methodology", message: "Methodology" }),
    to: "/node-diversity/methodology/",
  },
];

function SiteHeader({ active }) {
  return (
    <header className="top wrap site-top">
      <div className="site-name">
        <Link className="brand" to="/node-diversity/">
          <Translate id="nodeDiversity.site.name">Cardano Node Diversity</Translate>
        </Link>
      </div>
      {/* These are navigation links styled as tabs, not tabs that switch an in-page panel. */}
      <nav aria-label={translate({ id: "nodeDiversity.site.nav.label", message: "Node diversity navigation" })}>
        {NAV_ITEMS.map((item) => (
          <Link key={item.id} to={item.to} aria-current={active === item.id ? "page" : undefined}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

function SiteFooter({ compact = false }) {
  return (
    <footer className="wrap">
      <strong>
        <Translate id="nodeDiversity.site.footer.brand">Cardano Node Diversity</Translate>
      </strong>
      <div aria-label={translate({ id: "nodeDiversity.site.footer.label", message: "More node diversity resources" })}>
        {compact && <Link to="/node-diversity/"><Translate id="nodeDiversity.site.footer.back">Back to Node Diversity</Translate></Link>}
        <Link to="/node-diversity/operator-guide/"><Translate id="nodeDiversity.site.footer.operator">Operator guide</Translate></Link>
        <Link to="/node-diversity/app-backends/"><Translate id="nodeDiversity.site.footer.apps">App backends</Translate></Link>
        {!compact && (
          <a href="https://github.com/pragma-org/node-diversity-conformance"><Translate id="nodeDiversity.site.footer.conformance">Open conformance repository</Translate></a>
        )}
      </div>
    </footer>
  );
}

/**
 * Shared shell for the Node Diversity microsite pages hosted on cardano.org.
 *
 * @param {object} props
 * @param {string} props.title Browser and social title.
 * @param {string} [props.description] Page description.
 * @param {string} [props.active] Active item in the microsite navigation.
 * @param {React.ReactNode} props.children Page content.
 * @param {boolean} [props.compactFooter] Show the compact footer used by the app backend guide.
 */
export default function NodeDiversitySite({
  title,
  description = DESCRIPTION,
  active,
  children,
  compactFooter = false,
}) {
  return (
    <Layout title={title} description={description}>
      <div className="nd-site">
        <SiteHeader active={active} />
        {children}
        <SiteFooter compact={compactFooter} />
      </div>
    </Layout>
  );
}
