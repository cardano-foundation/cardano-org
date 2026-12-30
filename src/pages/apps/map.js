import React from "react";
import Layout from "@theme/Layout";
import Head from "@docusaurus/Head";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { translate } from "@docusaurus/Translate";

import SiteHero from "@site/src/components/Layout/SiteHero";
import BoundaryBox from "@site/src/components/Layout/BoundaryBox";
import Grid from "@site/src/components/Layout/Grid";
import AppIcon from "@site/src/components/AppIcon";
import OpenGraphInfo from "@site/src/components/Layout/OpenGraphInfo";

import { Showcases, Categories } from "@site/src/data/apps";
import { buildEcosystemMap } from "@site/src/data/ecosystemMap";
import appStats from "@site/src/data/tx-stats.json";
import { getTxCount } from "@site/src/utils/appStats";
import mapMeta from "@site/src/data/ecosystem-map-meta.json";

import styles from "./map.module.css";

// Group labels by id, see MapGroups in src/data/ecosystemMap.js.
const GROUP_LABELS = {
  wallets: translate({ id: "apps.map.group.wallets", message: "Wallets" }),
  defi: translate({ id: "apps.map.group.defi", message: "DeFi" }),
  markets: translate({ id: "apps.map.group.markets", message: "Marketplaces, NFTs, and Games" }),
  governance: translate({ id: "apps.map.group.governance", message: "Governance, Identity, and Proof" }),
  tools: translate({ id: "apps.map.group.tools", message: "Tools, Data, and More" }),
};

const MAP = buildEcosystemMap(Showcases, Categories, getTxCount);
const EPOCH = appStats.metadata?.chainEpoch;

// Images rendered by scripts/generate-ecosystem-map.js, which writes their paths into
// ecosystem-map-meta.json. A path is null when no image exists yet. An image may lag behind
// the page by a few epochs, its caption names the epoch it shows.
const { share: SHARE, og: OG } = mapMeta;

function MapTile({ app }) {
  return (
    <li>
      <Link to={`/apps/${app.slug}`} className={styles.tile}>
        <AppIcon app={app} className={styles.tileIcon} />
        <span className={styles.tileName}>{app.title}</span>
      </Link>
    </li>
  );
}

function CategoryBlock({ block }) {
  return (
    <section className={styles.block} style={{ "--block-apps": block.apps.length }}>
      <h4 className={styles.blockTitle}>
        <span className={styles.blockDot} style={{ background: block.color }} aria-hidden="true" />
        {block.label}
        <span className={styles.count}>{block.apps.length}</span>
      </h4>
      <Grid as="ul" className={styles.tiles}>
        {block.apps.map(({ app }) => (
          <MapTile key={app.slug} app={app} />
        ))}
      </Grid>
    </section>
  );
}

export default function EcosystemMap() {
  const mapImage = useBaseUrl(SHARE.path || "");

  return (
    <Layout
      title={translate({ id: "apps.map.seo.title", message: "Cardano Ecosystem Map" })}
      description={translate(
        {
          id: "apps.map.seo.description",
          message:
            "The {count} apps listed on cardano.org on one map, grouped by what they do: wallets, DeFi, marketplaces, governance, and tools.",
        },
        { count: Showcases.length }
      )}
    >
      {/* Unlisted for now: reachable by URL only, kept out of search and the sitemap. */}
      <Head>
        <meta name="robots" content="noindex" />
      </Head>
      {OG.path ? <OpenGraphInfo image={OG.path} /> : <OpenGraphInfo pageName="apps" />}
      <SiteHero
        title={translate({ id: "apps.map.hero.title", message: "Cardano Ecosystem Map" })}
        description={translate(
          {
            id: "apps.map.hero.description",
            message: "The {count} apps listed on cardano.org, on one map.",
          },
          { count: Showcases.length }
        )}
        bannerType="fluidBlue"
      />
      <main>
        <BoundaryBox className={styles.page}>
          {SHARE.path && (
          <figure className={styles.map}>
            <a href={mapImage} target="_blank" rel="noopener noreferrer">
              <img
                className={styles.mapImage}
                src={mapImage}
                width="3200"
                height="1800"
                alt={translate(
                  {
                    id: "apps.map.image.alt",
                    message:
                      "Cardano ecosystem map: the {count} apps listed on cardano.org arranged in rings around the Cardano logo, grouped into wallets, DeFi, markets and games, governance and identity, and tools and data. Every app is listed below.",
                  },
                  { count: Showcases.length }
                )}
              />
            </a>
            <figcaption className={styles.mapCaption}>
              <span>
                {translate({
                  id: "apps.map.image.caption",
                  message: "The map shows the apps listed on cardano.org, a curated selection of what is built on Cardano. Free to share.",
                })}
                {SHARE.epoch != null && (
                  <>
                    {" "}
                    {translate(
                      {
                        id: "apps.map.image.epoch",
                        message: "The image shows the state of epoch {epoch}.",
                      },
                      { epoch: SHARE.epoch }
                    )}
                  </>
                )}
              </span>
              <a className="button button--primary button--sm" href={mapImage} download>
                {translate({ id: "apps.map.image.download", message: "Download image" })}
              </a>
            </figcaption>
          </figure>
          )}

          <h2 className={styles.listTitle}>
            {translate({ id: "apps.map.list.title", message: "Every app on the map" })}
          </h2>
          <p className={styles.note}>
            {translate(
              {
                id: "apps.map.note",
                message:
                  "Generated from the apps directory. Where on-chain transactions can be attributed, a category lists its most active apps first (last 30 days, epoch {epoch}). Everywhere else maintainer picks come first, then the alphabet.",
              },
              { epoch: EPOCH }
            )}
          </p>
          <p className={styles.noteLinks}>
            <Link to="/apps/leaderboard">
              {translate({ id: "apps.map.note.leaderboard", message: "See the transaction leaderboard" })}
            </Link>
            <Link to="/apps">
              {translate({ id: "apps.map.note.directory", message: "Browse the apps directory" })}
            </Link>
          </p>

          {MAP.map((group) => (
            <section key={group.id} className={styles.group}>
              <h3 className={styles.groupTitle}>
                {GROUP_LABELS[group.id] || group.label}
                <span className={styles.count}>{group.count}</span>
              </h3>
              <div className={styles.blocks}>
                {group.blocks.map((block) => (
                  <CategoryBlock key={block.id} block={block} />
                ))}
              </div>
            </section>
          ))}
        </BoundaryBox>
      </main>
    </Layout>
  );
}
