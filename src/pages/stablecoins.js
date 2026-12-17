import React from "react";
import clsx from "clsx";
import Layout from "@theme/Layout";
import { translate } from "@docusaurus/Translate";

import SiteHero from "@site/src/components/Layout/SiteHero";
import OpenGraphInfo from "@site/src/components/Layout/OpenGraphInfo";
import FeaturedTitleWithText from "@site/src/components/Layout/FeaturedTitleWithText";
import TitleWithText from "@site/src/components/Layout/TitleWithText";
import HighlightCallout from "@site/src/components/Layout/HighlightCallout";
import PageCTA from "@site/src/components/Layout/PageCTA";

import StablecoinGrid from "@site/src/components/StablecoinCard/StablecoinGrid";
import BridgeGrid from "@site/src/components/BridgeCard/BridgeGrid";

import StablecoinsStatsBar from "@site/src/components/Stablecoins/StatsBar";
import GetStablecoinsSteps from "@site/src/components/Stablecoins/GetStablecoinsSteps";
import WhyCardanoGrid from "@site/src/components/Stablecoins/WhyCardanoGrid";
import ThreeTypesGrid from "@site/src/components/Stablecoins/ThreeTypesGrid";
import PullQuote from "@site/src/components/Stablecoins/PullQuote";
import useStablecoinLiveData from "@site/src/components/Stablecoins/useStablecoinLiveData";

import styles from "./stablecoins.module.css";

// Section intro on the Figma "Block / Two Column" (TitleWithText block): an
// eyebrow and a title, with the text in the page's own column where needed.
function SectionHeading({ eyebrow, title, description, className }) {
  return (
    <TitleWithText
      variant="block"
      tone="neutral"
      headingLevel={2}
      eyebrow={eyebrow}
      title={title}
      description={description}
      className={clsx(styles.sectionHead, className)}
    />
  );
}

function IntroSection({ liveData }) {
  return (
    <section className={clsx(styles.section, styles.intro)}>
      <div className={clsx("container", styles.stack)}>
        <FeaturedTitleWithText
          headingLevel={2}
          titleSize="h1"
          className={styles.introBlock}
          title={translate({
            id: "stablecoins.explainer.whatIs.title",
            message: "What is a stablecoin?",
          })}
          lead={translate({
            id: "stablecoins.intro.lead",
            message:
              "A digital asset designed to hold a steady value, usually pegged 1:1 to the US dollar.",
          })}
          description={translate({
            id: "stablecoins.intro.text",
            message:
              "Stablecoins are used for cross-border payments and across DeFi for trading, lending and saving. On Cardano, five are issued natively.",
          })}
          buttonLabel={translate({
            id: "stablecoins.intro.button",
            message: "Set up a wallet",
          })}
          buttonLink="/wallets"
        />
        <StablecoinsStatsBar liveData={liveData} />
      </div>
    </section>
  );
}

function NativeSection({ liveData }) {
  return (
    <section id="ecosystem" className={clsx(styles.section, styles.native)}>
      <div className={clsx("container", styles.stack)}>
        <SectionHeading
          eyebrow={translate({
            id: "stablecoins.ecosystem.eyebrow",
            message: "Native stablecoins",
          })}
          title={translate({
            id: "stablecoins.ecosystem.title",
            message: "The Cardano stablecoin ecosystem",
          })}
          description={translate({
            id: "stablecoins.ecosystem.text",
            message:
              "Five stablecoins are issued natively on Cardano, and most trading and lending on the network is priced in them.",
          })}
        />
        <div>
          <StablecoinGrid liveData={liveData} />
          <p className={styles.sourceNote}>
            {translate({
              id: "stablecoins.ecosystem.sourceNote",
              message:
                "Market data provided by CoinGecko. Values may lag exchange tickers by a few minutes.",
            })}
          </p>
        </div>
      </div>
    </section>
  );
}

function BridgedSection() {
  return (
    <section id="bridged-stablecoins" className={styles.section}>
      <div className={clsx("container", styles.stack)}>
        <div className={styles.split}>
          <SectionHeading
            className={styles.splitHeading}
            eyebrow={translate({
              id: "stablecoins.bridges.eyebrow",
              message: "Bridged stablecoins",
            })}
            title={translate({
              id: "stablecoins.bridges.title",
              message: "Stablecoins with bridges to Cardano",
            })}
          />
          <div className={styles.splitCopy}>
            <p className={styles.splitLeadBold}>
              {translate({
                id: "stablecoins.bridges.subtitle",
                message:
                  "Five extra stablecoins. The same ecosystem. Even more options.",
              })}
            </p>
            <p className={styles.splitText}>
              {translate({
                id: "stablecoins.bridges.intro",
                message:
                  "The future is interoperable, and so are stablecoins. From PayPal to MakerDAO, several bridges give you access to Cardano’s advantages.",
              })}
            </p>
          </div>
        </div>
        <BridgeGrid />
      </div>
    </section>
  );
}

function GetStartedSection() {
  return (
    <section id="get-started" className={styles.section}>
      <div className={clsx("container", styles.stack)}>
        <SectionHeading
          className={styles.wideHead}
          eyebrow={translate({
            id: "stablecoins.getStarted.eyebrow",
            message: "Get started",
          })}
          title={translate({
            id: "stablecoins.getStarted.title",
            message: "How to get stablecoins on Cardano",
          })}
          description={translate({
            id: "stablecoins.getStarted.subtitle",
            message: "Ready to start? You only need four simple steps.",
          })}
        />
        <GetStablecoinsSteps />
      </div>
    </section>
  );
}

function UnderstandSection() {
  return (
    <section id="explainer" className={styles.section}>
      <div className={clsx("container", styles.understand)}>
        <div className={clsx(styles.split, styles.understandIntro)}>
          <SectionHeading
            className={styles.understandHeading}
            eyebrow={translate({
              id: "stablecoins.explainer.eyebrow",
              message: "Stablecoins on Cardano",
            })}
            title={translate({
              id: "stablecoins.explainer.title",
              message: "Understand stablecoins",
            })}
          />
          <div className={styles.splitCopy}>
            <p className={styles.splitLead}>
              {translate({
                id: "stablecoins.explainer.intro1",
                message:
                  "Cardano supports five active stablecoins issued natively on the chain (USDCx, USDM, USDA, DJED, and iUSD), alongside several more that reach Cardano via bridges from other ecosystems.",
              })}
            </p>
            <p className={styles.splitText}>
              {translate({
                id: "stablecoins.explainer.intro2",
                message:
                  "Unlike most blockchains, Cardano stablecoins are native tokens, not smart contracts. They get treated as first-class citizens, similar to Cardano’s very own native asset, ada. This means lower fees, no hidden risk, and transfers that work as you expect, every time.",
              })}
            </p>
          </div>
        </div>
        <hr className={styles.divider} />
        <div className={styles.whatIs}>
          <div className={styles.whatIsCopy}>
            <h3 className={styles.whatIsTitle}>
              {translate({
                id: "stablecoins.explainer.whatIs.heading",
                message: "What is a stablecoin?",
              })}
            </h3>
            <p className={styles.whatIsKicker}>
              {translate({
                id: "stablecoins.explainer.whatIs.eyebrow",
                message: "New to stablecoins? Start here.",
              })}
            </p>
            <p>
              {translate({
                id: "stablecoins.explainer.whatIs.body1",
                message:
                  "A stablecoin is a type of cryptocurrency designed to hold a steady value and typically pegged 1:1 to the US dollar. Whereas Bitcoin, Ether, or ada can rise and fall with the market, a stablecoin is engineered to stay put.",
              })}
            </p>
            <p>
              {translate({
                id: "stablecoins.explainer.whatIs.body2",
                message:
                  "That stability makes them useful in ways that other assets can’t match. For example, when sending money across borders, the receiver doesn’t get less than the original amount sent. Stablecoins also provide some protection from market volatility and quick price drops. This means DeFi users can lend, earn yield, and provide liquidity while limiting their exposure to price swings.",
              })}
            </p>
            <p>
              {translate({
                id: "stablecoins.explainer.whatIs.body3",
                message:
                  "Think of a stablecoin as digital cash: spendable, moveable, and programmable, but without the volatility.",
              })}
            </p>
          </div>
          <PullQuote
            text={translate({
              id: "stablecoins.explainer.pullQuote",
              message:
                "A stablecoin lets you move the value of a dollar at the speed of the internet, without asking permission from a bank, and without the fees banks usually charge.",
            })}
          />
        </div>
      </div>
    </section>
  );
}

function ThreeTypesSection() {
  return (
    <section className={clsx(styles.section, styles.types)}>
      <div className={clsx("container", styles.stackTight)}>
        <h2 className={styles.typesTitle}>
          {translate({
            id: "stablecoins.explainer.threeTypes.title",
            message: "The three types of stablecoins",
          })}
        </h2>
        <ThreeTypesGrid />
      </div>
    </section>
  );
}

function BridgesExplainer() {
  return (
    <section className={styles.explainerBand}>
      <div className="container">
        <HighlightCallout
          art="05"
          eyebrow={translate({
            id: "stablecoins.explainer.bridgesQ.title",
            message: "What are stablecoin bridges?",
          })}
        >
          {translate({
            id: "stablecoins.explainer.bridgesQ.body",
            message:
              "Stablecoin bridges give you the possibility of moving your assets across chains, without losing value, and without complication. One authoritative entity oversees the stablecoin's minting process, everything else flows naturally.",
          })}
        </HighlightCallout>
      </div>
    </section>
  );
}

function WhyCardanoSection() {
  return (
    <section id="why-cardano" className={styles.section}>
      <div className={clsx("container", styles.stack)}>
        <SectionHeading
          className={styles.whyHead}
          eyebrow={translate({
            id: "stablecoins.whyCardano.eyebrow",
            message: "Why Cardano",
          })}
          title={translate({
            id: "stablecoins.whyCardano.title",
            message: "Why Cardano is a perfect fit for stablecoins and finance",
          })}
          description={[
            translate({
              id: "stablecoins.whyCardano.subtitle",
              message:
                "Because how financial assets move matters as much as what they’re worth.",
            }),
            translate({
              id: "stablecoins.whyCardano.intro",
              message:
                "Cardano is built for resilience, freedom and simplicity. From liquid staking to interoperability, with no slashing for validator errors, Cardano makes a difference where it matters most.",
            }),
          ]}
        />
        <WhyCardanoGrid />
      </div>
    </section>
  );
}

export default function Stablecoins() {
  const liveData = useStablecoinLiveData();

  return (
    <Layout
      wrapperClassName="web2026"
      title={translate({
        id: "stablecoins.layout.title",
        message: "Stablecoins on Cardano",
      })}
      description={translate({
        id: "stablecoins.layout.description",
        message:
          "Discover the stablecoins available on Cardano: fiat-backed, overcollateralised, and synthetic. Learn how they work, where to get them, and why Cardano's predictable, low-fee foundation makes a difference.",
      })}
    >
      <OpenGraphInfo />
      <SiteHero
        breadcrumb={[
          {
            label: translate({ id: "stablecoins.hero.crumb.ecosystem", message: "Ecosystem" }),
          },
          {
            label: translate({ id: "stablecoins.hero.crumb.page", message: "Stablecoins" }),
          },
        ]}
        title={translate({
          id: "stablecoins.hero.title",
          message: "Stablecoins on Cardano",
        })}
        description={translate({
          id: "stablecoins.hero.description",
          message:
            "Dollar-pegged digital assets that move natively on Cardano, used for payments, trading and saving across the ecosystem.",
        })}
        art="A"
      />
      <main className={styles.page}>
        <IntroSection liveData={liveData} />
        <NativeSection liveData={liveData} />
        <BridgedSection />
        <GetStartedSection />
        <UnderstandSection />
        <ThreeTypesSection />
        <BridgesExplainer />
        <WhyCardanoSection />
        <PageCTA
          theme="brand"
          illustration="03"
          className={styles.cta}
          title={translate({
            id: "stablecoins.cta.title",
            message: "Ready to hold your first stablecoin? Start with a wallet.",
          })}
          buttonText={translate({
            id: "stablecoins.cta.button",
            message: "Set up a wallet",
          })}
          href="/wallets"
        />
      </main>
    </Layout>
  );
}
