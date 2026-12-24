import React from "react";
import Layout from "@theme/Layout";
import { translate } from "@docusaurus/Translate";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import SiteHero from "@site/src/components/Layout/SiteHero";
import BackgroundWrapper from "@site/src/components/Layout/BackgroundWrapper";
import BoundaryBox from "@site/src/components/Layout/BoundaryBox";
import TitleWithText from "@site/src/components/Layout/TitleWithText";
import SpacerBox from "@site/src/components/Layout/SpacerBox";
import Layer2Card from "@site/src/components/Layer2Card";
import { StateChannels, Rollups, Sidechains } from "@site/src/data/layer-2";
import styles from "./layer-2.module.css";
import Grid from "@site/src/components/Layout/Grid";

function CategoryHeader({ category, inverted = false }) {
  return (
    <div className={inverted ? styles.invertedHeader : undefined}>
      <TitleWithText headingLevel={2}
        title={category.title}
        description={[category.description]}
        titleType="black"
        headingDot={true}
      />
    </div>
  );
}

function CardGrid({ projects }) {
  return (
    <Grid minItemWidth="320px" className={styles.grid}>
      {projects.map((project) => (
        <Layer2Card key={project.name} {...project} />
      ))}
    </Grid>
  );
}

export default function Layer2() {
  const ctaGraphicUrl = useBaseUrl("/img/layer-2/footer-right-graphic.svg");
  return (
    <Layout
      title={translate({
        id: "layer2.layout.title",
        message: "Cardano Layer 2 Landscape",
      })}
      description={translate({
        id: "layer2.layout.description",
        message:
          "Discover the growing ecosystem of state channels, rollups, and partner chains that enhance Cardano's performance with resilience, data flexibility, and higher rates of transaction speed.",
      })}
    >
      <div className={styles.hero}>
        <SiteHero
          title={translate({
            id: "layer2.hero.title",
            message: "Cardano Layer 2 Landscape",
          })}
          description={translate({
            id: "layer2.hero.description",
            message:
              "Discover the growing ecosystem of state channels, rollups, and partner chains that enhance Cardano's performance. These scaling solutions offer resilience, data flexibility, and lower costs together with higher rates of transaction speed.",
          })}
          titleSize="h1"
        />
      </div>

      <main>
        {/* State Channels: light section */}
        <BackgroundWrapper>
          <BoundaryBox>
            <CategoryHeader category={StateChannels} />
            <CardGrid projects={StateChannels.projects} />
          </BoundaryBox>
          <SpacerBox size="medium" />
        </BackgroundWrapper>

        {/* Rollups: deep-blue section with centered "zoom" starburst */}
        <div className={styles.rollupsBackground}>
          <BoundaryBox>
            <CategoryHeader category={Rollups} inverted={true} />
            <CardGrid projects={Rollups.projects} />
          </BoundaryBox>
        </div>

        {/* Sidechains and Private Chains: light section */}
        <BackgroundWrapper>
          <BoundaryBox>
            <CategoryHeader category={Sidechains} />
            <CardGrid projects={Sidechains.projects} />
            <SpacerBox size="small" />
          </BoundaryBox>
          <BoundaryBox>
            <TitleWithText headingLevel={2}
              description={translate({
                id: "layer2.context.description",
                message:
                  "A [layer 2](/glossary/layer-2) processes transactions off the main chain and settles the outcome on the [layer 1](/glossary/layer-1). New to how the main chain runs programs? Start with the [smart contracts](/smart-contracts) explainer and [how Cardano works](/how-cardano-works).",
              })}
            />
          </BoundaryBox>
          <SpacerBox size="medium" />
        </BackgroundWrapper>

        {/* Call to action: dark section */}
        <div className={styles.ctaSection}>
          <img
            className={styles.ctaGraphic}
            src={ctaGraphicUrl}
            alt=""
            aria-hidden="true"
          />
          <div className={styles.ctaContainer}>
            <div className={styles.cta}>
              <h2 className={styles.ctaText}>
                <span>
                  {translate({
                    id: "layer2.cta.line1",
                    message: "Build the future of trustless infrastructure.",
                  })}
                </span>
                <span>
                  {translate({ id: "layer2.cta.line2", message: "Use Cardano." })}
                </span>
              </h2>
              <Link
                className="button button--pill-white"
                to="https://developers.cardano.org/"
                target="_blank"
                rel="noopener noreferrer"
              >
                {translate({ id: "layer2.cta.button", message: "Start Today" })}
              </Link>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
