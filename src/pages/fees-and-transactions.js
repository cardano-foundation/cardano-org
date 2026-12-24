import Layout from "@theme/Layout";
import clsx from "clsx";
import useBaseUrl from "@docusaurus/useBaseUrl";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { translate } from "@docusaurus/Translate";
import SiteHero from "@site/src/components/Layout/SiteHero";
import BoundaryBox from "@site/src/components/Layout/BoundaryBox";
import TitleWithText from "@site/src/components/Layout/TitleWithText";
import FeaturedTitleWithText from "@site/src/components/Layout/FeaturedTitleWithText";
import HighlightCallout from "@site/src/components/Layout/HighlightCallout";
import WorkedExample from "@site/src/components/Layout/WorkedExample";
import PageCTA from "@site/src/components/Layout/PageCTA";
import OpenGraphInfo from "@site/src/components/Layout/OpenGraphInfo";
import styles from "./fees-and-transactions.module.css";

// Figma "Sub Page Exploration" > "Transactions+Fees" (desktop 691:2763,
// mobile 776:14009).

// Discs of the "What you pay for on Cardano" art (Figma 712:3618), listed
// bottom to top. Each class sets the fill and the position in the row.
const PAY_DISCS = [
  "discPhotonGlow",
  "discPhotonFar",
  "discBrandFar",
  "discPurpleFar",
  "discPurpleGlowFar",
  "discObsidian",
  "discBrand",
  "discPurpleGlass",
  "discPhoton",
];

// Discs of the minimum ada band (Figma 888:18683).
const MIN_ADA_DISCS = [
  { file: "min-ada-disc-bottom.svg", className: "minAdaDiscBottom" },
  { file: "min-ada-disc-top.svg", className: "minAdaDiscTop" },
  { file: "min-ada-disc-right.svg", className: "minAdaDiscRight" },
];

function HomepageHeader() {
  return (
    <SiteHero
      breadcrumb={[
        {
          label: translate({ id: "feesAndTransactions.hero.breadcrumb.learn", message: "Learn" }),
          to: "/learn",
        },
        {
          label: translate({
            id: "feesAndTransactions.hero.breadcrumb.current",
            message: "Fees & Transaction Model",
          }),
        },
      ]}
      title={translate({
        id: "feesAndTransactions.hero.title",
        message: "Cardano Fees & Transaction Model",
      })}
      description={translate({
        id: "feesAndTransactions.hero.description",
        message:
          "How fees are calculated, why they’re predictable, what the minimum ada requirement means, and how the accounting model compares to account-based chains.",
      })}
      inShort={translate({
        id: "feesAndTransactions.hero.inShort",
        message:
          "Fees depend on a transaction’s size, not the amount it moves, so you know the price before you sign.",
      })}
      art="C"
    />
  );
}

function WhyItMattersCard() {
  return (
    <HighlightCallout
      layout="card"
      art="02"
      eyebrow={translate({ id: "feesAndTransactions.callout.why.label", message: "Why it matters:" })}
      className={styles.card}
    >
      {translate({
        id: "feesAndTransactions.callout.why.text",
        message:
          "Predictable fees mean no surprise overpayment, no bidding war to get included in a block, and a calmer user experience, especially for everyday payments.",
      })}
    </HighlightCallout>
  );
}

function SizeNotStepsCard() {
  return (
    <HighlightCallout
      layout="card"
      art="02"
      eyebrow={translate({ id: "feesAndTransactions.callout.size.label", message: "Size, not steps:" })}
      className={styles.card}
    >
      {translate({
        id: "feesAndTransactions.callout.size.text",
        message:
          "A large but simple transaction can cost more than a small transaction that runs a script, because the fee formula weights the bytes you add to the ledger.",
      })}
    </HighlightCallout>
  );
}

function PayArt() {
  return (
    <div className={styles.payArt} aria-hidden="true">
      {PAY_DISCS.map((disc) => (
        <span key={disc} className={clsx(styles.disc, styles[disc])} />
      ))}
    </div>
  );
}

function MinAdaArt() {
  const base = useBaseUrl("/img/web2026/fees/");
  return (
    <div className={styles.minAdaArt} aria-hidden="true">
      <div className={styles.minAdaArtBox}>
        {MIN_ADA_DISCS.map(({ file, className }) => (
          <img
            key={file}
            className={clsx(styles.minAdaDisc, styles[className])}
            src={`${base}${file}`}
            width="591.018"
            height="591.018"
            alt=""
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const noise = useBaseUrl("/img/web2026/hero/noise.webp");
  const { i18n } = useDocusaurusContext();
  const formatNumber = (value) => new Intl.NumberFormat(i18n.currentLocale).format(value);

  return (
    <Layout
      title={translate({
        id: "feesAndTransactions.meta.title",
        message: "Cardano Fees & Transaction Model",
      })}
      description={translate({
        id: "feesAndTransactions.meta.description",
        message:
          "Learn how Cardano transaction fees are calculated from transaction size, how the minimum ada (min-UTxO) requirement works, and how the eUTXO model compares to account-based fee models.",
      })}
    >
      <OpenGraphInfo />
      <HomepageHeader />

      <div className={styles.page} style={{ "--fees-noise": `url(${noise})` }}>
        {/* What you pay for on Cardano (Figma 707:8244) */}
        <section className={clsx(styles.section, styles.pay)}>
          <span className={styles.noise} aria-hidden="true" />
          <BoundaryBox className={styles.payInner}>
            <TitleWithText
              headingLevel={2}
              className={clsx(styles.text, styles.payText)}
              title={translate({
                id: "feesAndTransactions.overview.title",
                message: "What you pay for on Cardano",
              })}
              description={[
                translate({
                  id: "feesAndTransactions.overview.description1",
                  message:
                    "Every transaction on Cardano pays a small fee. The fee is not set by block producers in an open auction, and it does not depend on how much ada you move. Instead, it is calculated from the **size of the transaction in bytes** using public, network-wide protocol parameters.",
                }),
                translate({
                  id: "feesAndTransactions.overview.description2",
                  message:
                    "Because the size of a transaction is known before you submit it, the exact fee is knowable in advance. That predictability is one of Cardano's defining user-experience properties: you see the price before you sign.",
                }),
              ]}
            />
          </BoundaryBox>
          <PayArt />
        </section>

        {/* How the fee is calculated (Figma 709:13134, Block / Intro) */}
        <section className={styles.section}>
          <BoundaryBox>
            <FeaturedTitleWithText
              headingLevel={2}
              className={styles.feeIntro}
              title={translate({
                id: "feesAndTransactions.how.title",
                message: "How the fee is calculated",
              })}
              description={[
                translate({
                  id: "feesAndTransactions.how.description1",
                  message:
                    "The minimum [transaction fee](/glossary/transaction-fee) is **fee = a × size + b**, where **size** is the transaction's serialized size in bytes.",
                }),
                translate({
                  id: "feesAndTransactions.how.description2",
                  message:
                    "On mainnet, **a** (the per-byte component, protocol parameter minFeeA / txFeePerByte) is **44 lovelace per byte**, and **b** (the fixed component, protocol parameter minFeeB / txFeeFixed) is **155,381 lovelace**. A simple ada transfer is typically 200 to 300 bytes, so the fee works out to a fraction of an ada, roughly 0.16 to 0.17 ada.",
                }),
                translate({
                  id: "feesAndTransactions.how.description3",
                  message:
                    "Both **a** and **b** are protocol parameters. They are not hardcoded constants, and they can be changed through the network's governance and parameter-update process.",
                }),
              ]}
              quote={translate({
                id: "feesAndTransactions.how.quote",
                message:
                  "You pay for the space your transaction takes up on the chain, not for the value it moves.",
              })}
              buttonLabel={translate({
                id: "feesAndTransactions.how.buttonLabel",
                message: "Explore the protocol parameters (CIPs)",
              })}
              buttonLink="https://github.com/cardano-foundation/CIPs/tree/master/CIP-0009"
            />
          </BoundaryBox>
        </section>

        {/* Determinism (Figma 715:7172) */}
        <section className={styles.section}>
          <div className={styles.split}>
            <TitleWithText
              headingLevel={2}
              className={clsx(styles.text, styles.eyebrowPrimary)}
              eyebrow={translate({
                id: "feesAndTransactions.divider.deterministic",
                message: "Predictable by design",
              })}
              title={translate({
                id: "feesAndTransactions.deterministic.title",
                message: "Determinism: you know the price before you sign",
              })}
              description={[
                translate({
                  id: "feesAndTransactions.deterministic.description1",
                  message:
                    "Cardano's fee depends only on transaction size and two public parameters. The size is fixed at construction time, so the wallet can compute the exact fee and show it to you before you authorize the transaction.",
                }),
                translate({
                  id: "feesAndTransactions.deterministic.description2",
                  message:
                    "This contrasts with account-based models such as Ethereum, where fees are driven by computation (gas) inside the virtual machine (the on-chain execution environment) rather than by transaction size. There, the exact cost can depend on contract execution paths, so it is less directly tied to the bytes you publish.",
                }),
              ]}
            />
            <WhyItMattersCard />
          </div>
        </section>

        {/* Minimum ada (Figma 710:13247, Block / Two Column on a tinted band) */}
        <section className={clsx(styles.section, styles.minAda)}>
          <span className={styles.noise} aria-hidden="true" />
          <BoundaryBox className={styles.minAdaInner}>
            <TitleWithText
              variant="block"
              headingLevel={2}
              className={styles.minAdaText}
              eyebrow={translate({
                id: "feesAndTransactions.divider.minutxo",
                message: "Minimum ada (min-UTxO)",
              })}
              title={translate({
                id: "feesAndTransactions.minutxo.title",
                message: "The minimum ada requirement",
              })}
              description={[
                translate({
                  id: "feesAndTransactions.minutxo.description1",
                  message:
                    "Cardano uses the [UTXO model](/glossary/utxo) (extended, or [eUTXO](/glossary/eutxo)), where value lives in discrete outputs rather than in accounts with running balances. To stop the ledger from filling up with tiny dust outputs, every output must contain a minimum amount of ada.",
                }),
                translate({
                  id: "feesAndTransactions.minutxo.description2",
                  message:
                    "Since the Babbage era, that minimum is calculated as (160 + serialized output size in bytes) × utxoCostPerByte, where utxoCostPerByte (the coinsPerUTxOByte parameter) is 4,310 lovelace per byte on mainnet. The fixed 160-byte overhead covers the transaction input and the output's entry in the UTxO set.",
                }),
                translate({
                  id: "feesAndTransactions.minutxo.description3",
                  message:
                    "A simple ada-only output therefore carries roughly 1 ada as its minimum. Outputs that hold [native tokens](/glossary/native-token), a Plutus script (Cardano's smart contract language), or an inline datum (data attached directly to the output) are larger, so their minimum ada is higher. The ada is locked, not burned: it is returned in full when the output is later spent.",
                }),
              ]}
            />
          </BoundaryBox>
          <MinAdaArt />
        </section>

        {/* Worked example (Figma 1082:8389, Block / Worked Example) */}
        <section className={styles.section}>
          <div className={styles.wide}>
            <FeaturedTitleWithText
              headingLevel={2}
              titleSize="h1"
              title={translate({
                id: "feesAndTransactions.minutxo.calc.title",
                message: "Worked example",
              })}
              description={[
                translate({
                  id: "feesAndTransactions.minutxo.calc.description1",
                  message:
                    "A basic ada-only output serializes to about 67 bytes. At 4,310 lovelace per byte the locked minimum is (160 + 67) × 4,310 = 978,370 lovelace, or about **1 ada**.",
                }),
                translate({
                  id: "feesAndTransactions.minutxo.calc.description2",
                  message:
                    "Add a [native token](/glossary/native-token) or an inline datum (data attached directly to the output) and the serialized size grows, so the required minimum ada grows in step. This is the [UTxO cost per byte](/glossary/utxo-cost-per-byte) rule in action.",
                }),
              ]}
              quote={translate({
                id: "feesAndTransactions.minutxo.calc.quote",
                message:
                  "Minimum ada is a refundable deposit that scales with how much space your output occupies.",
              })}
              buttonLabel={translate({
                id: "feesAndTransactions.minutxo.calc.buttonLabel",
                message: "UTxO cost per byte",
              })}
              buttonLink="/glossary/utxo-cost-per-byte"
            />
            <WorkedExample
              className={styles.workedExample}
              title={translate({
                id: "feesAndTransactions.example.title",
                message: "An ada-only output of about 67 bytes",
              })}
              terms={[
                {
                  value: "160",
                  label: translate({ id: "feesAndTransactions.example.overhead", message: "Bytes of fixed overhead" }),
                },
                {
                  value: "+ 67",
                  label: translate({ id: "feesAndTransactions.example.bytes", message: "Bytes in the output" }),
                },
                {
                  value: `× ${formatNumber(4310)}`,
                  label: translate({ id: "feesAndTransactions.example.perByte", message: "Lovelace per byte" }),
                },
                {
                  value: `= ${formatNumber(978370)}`,
                  label: translate({ id: "feesAndTransactions.example.locked", message: "Lovelace locked" }),
                },
                {
                  value: translate({ id: "feesAndTransactions.example.resultValue", message: "≈ 1 ada" }),
                  label: translate({ id: "feesAndTransactions.example.minimum", message: "Minimum ada" }),
                  result: true,
                },
              ]}
              note={translate({
                id: "feesAndTransactions.example.note",
                message:
                  "Add a native token or an inline datum and the output grows, so the minimum ada it must hold goes up too.",
              })}
            />
          </div>
        </section>

        {/* UTxO vs account (Figma 709:8753) */}
        <section className={styles.section}>
          <div className={styles.split}>
            <TitleWithText
              headingLevel={2}
              className={clsx(styles.text, styles.textSecondary)}
              eyebrow={translate({
                id: "feesAndTransactions.divider.model",
                message: "UTxO vs account",
              })}
              title={translate({
                id: "feesAndTransactions.model.title",
                message: "Why the accounting model shapes fees",
              })}
              description={[
                translate({
                  id: "feesAndTransactions.model.description1",
                  message:
                    "In an account-based model, the chain tracks each address's balance and a transaction mutates it. Fees there are driven mainly by computation: the more work a transaction does inside the virtual machine (the on-chain execution environment), the more it costs.",
                }),
                translate({
                  id: "feesAndTransactions.model.description2",
                  message:
                    "In Cardano's extended UTxO model, a transaction consumes whole inputs and creates new outputs. Fees are driven by the size of what you publish to the chain. Scripts still have their own execution budget and cost (priced through separate protocol parameters), but the base fee reflects footprint, not the script's execution cost.",
                }),
              ]}
            />
            <SizeNotStepsCard />
          </div>
        </section>

        {/* Fee markets and MEV (Figma 935:18900) */}
        <section className={clsx(styles.section, styles.markets)}>
          <BoundaryBox>
            <FeaturedTitleWithText
              headingLevel={2}
              titleSize="h1"
              className={styles.feeMarkets}
              title={translate({
                id: "feesAndTransactions.markets.title",
                message: "Fee markets\nand maximal extractable value",
              })}
              description={[
                translate({
                  id: "feesAndTransactions.markets.description1",
                  message:
                    "Unlike account-based chains with open gas bidding, Cardano has no general fee market where users outbid each other to be included. The per-byte fee plus the configurable minimum is the price; there is no auction for block space in the usual sense.",
                }),
                translate({
                  id: "feesAndTransactions.markets.description2",
                  message:
                    "Some [maximal extractable value (MEV)](/glossary/mev) still exists. The protocol does not enforce any transaction order within a block, and the stock node simply fills blocks in mempool arrival order. Reordering transactions would require a modified block producer, while back-running (adding your own transaction after one you see in the mempool) needs no modification at all. What actually keeps MEV limited on Cardano is that a transaction's inputs and outputs are fixed when it is built: a reordered transaction cannot be made to execute at a worse price, it either goes through as written or fails.",
                }),
              ]}
            />
          </BoundaryBox>
        </section>

        {/* Practical guidance (Figma 972:23839, Banner / CTA) */}
        <PageCTA
          theme="brand"
          className={styles.cta}
          title={translate({
            id: "feesAndTransactions.cta.title",
            message: "Practical guidance: what to expect",
          })}
          description={translate({
            id: "feesAndTransactions.cta.text",
            message:
              "For a typical ada transfer, expect to pay a tiny, predictable fee, a fraction of an ada (around 0.16 to 0.17 ada at current mainnet parameters), plus the refundable minimum-ada deposit on any new output. Your wallet shows the exact fee before you sign.",
          })}
          href="/glossary/utxo"
          buttonText={translate({
            id: "feesAndTransactions.cta.buttonLabel",
            message: "Explore the UTXO model",
          })}
        />
      </div>
    </Layout>
  );
}
