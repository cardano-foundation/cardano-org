import React from "react";
import Layout from "@theme/Layout";
import Head from "@docusaurus/Head";
import { translate } from "@docusaurus/Translate";
import OpenGraphInfo from "@site/src/components/Layout/OpenGraphInfo";
import SiteHero from "@site/src/components/Layout/SiteHero";
import TitleWithText from "@site/src/components/Layout/TitleWithText";
import HighlightCallout from "@site/src/components/Layout/HighlightCallout";
import FeatureCard from "@site/src/components/Layout/FeatureCard";
import ProofPointsList from "@site/src/components/Layout/ProofPointsList";
import PageCTA from "@site/src/components/Layout/PageCTA";
import UseCaseCard from "@site/src/components/UseCaseCard";
import FAQSection from "@site/src/components/FAQSection";
import AdaMedia from "@site/src/components/WhatIsCardano/AdaMedia";
import GetStartedList from "@site/src/components/WhatIsCardano/GetStartedList";
import HistoryChapters from "@site/src/components/WhatIsCardano/HistoryChapters";
import { getProofPoints } from "@site/src/data/whatIsCardanoProofPoints";
import { getWhatIsCardanoFAQ } from "@site/src/data/whatIsCardanoFAQ";
import { faqJsonLd } from "@site/src/utils/jsonLd";
import styles from "./what-is-cardano.module.css";

// /what-is-cardano, built from the Figma "What is Cardano" page (desktop
// 848:5430, mobile 891:6024).

// The Figma FAQ lists five of the six questions in the data file.
const FAQ_KEYS = ["crypto", "pos", "slashing", "control", "build"];

function IntroSection() {
  return (
    <section id="what-is-cardano" className={styles.introRow}>
      <TitleWithText
        headingLevel={2}
        className={styles.intro}
        title={translate({ id: "whatIsCardano.intro.title", message: "What is Cardano?" })}
        description={[
          translate({
            id: "whatIsCardano.intro.p1",
            message:
              "Cardano is a blockchain platform: a shared, public ledger that thousands of independent computers keep in sync without a company in the middle. It records who owns what, runs programs called smart contracts, and settles transactions in its own currency, ada. Development began in 2015 and the network went live in September 2017.",
          }),
          translate({
            id: "whatIsCardano.intro.p2",
            message:
              "Two things set Cardano apart from the start. Its consensus protocol, [Ouroboros](/ouroboros), was the first provably secure proof-of-stake protocol, published and peer-reviewed before it was deployed. And since 2025 the protocol's own rules, upgrades and treasury are decided on the chain itself by ada holders, stake pool operators and an elected committee, not by a foundation or a company.",
          }),
        ]}
      />
      <HighlightCallout
        layout="card"
        artImage="/img/web2026/what-is-cardano/plain-terms-art.webp"
        className={styles.plainTerms}
        eyebrow={translate({ id: "whatIsCardano.intro.plainTerms.eyebrow", message: "In plain terms" })}
      >
        {translate({
          id: "whatIsCardano.intro.plainTerms.text",
          message:
            "Cardano is a technology that lets people manage and exchange value, identity and governance over the internet, with rules that everyone can inspect and nobody can quietly change.",
        })}
      </HighlightCallout>
    </section>
  );
}

function AdaSection() {
  return (
    <AdaMedia id="ada" className={styles.section}>
      <TitleWithText
        variant="block"
        headingLevel={2}
        tone="primary"
        eyebrow={translate({ id: "whatIsCardano.divider.ada", message: "Ada" })}
        title={translate({ id: "whatIsCardano.ada.title", message: "What is ada?" })}
        description={[
          translate({
            id: "whatIsCardano.ada.p1",
            message:
              "Ada is the currency of the Cardano network, named after Ada Lovelace, the 19th-century mathematician often called the first computer programmer. You use ada to pay transaction fees, to stake and earn rewards, to vote in governance and to pay for services in applications built on Cardano. The supply is capped at 45 billion ada, and new ada enters circulation only from a fixed reserve, as staking rewards and treasury funding.",
          }),
          translate({
            id: "whatIsCardano.ada.p2",
            message:
              "Every ada also carries a stake in the network. You do not need to send it anywhere or lock it up to use that stake, which is one of the differences explained below.",
          }),
        ]}
        buttonLabel={translate({ id: "whatIsCardano.start.button", message: "Start step by step" })}
        buttonLink="/what-is-ada"
      />
    </AdaMedia>
  );
}

function HowItWorksSection() {
  const cards = [
    {
      key: "consensus",
      eyebrow: translate({ id: "whatIsCardano.how.consensus.eyebrow", message: "Consensus" }),
      title: translate({ id: "whatIsCardano.how.consensus.title", message: "Consensus: Ouroboros" }),
      text: translate({
        id: "whatIsCardano.how.consensus.text",
        message:
          "Time on Cardano is divided into slots of one second and epochs of five days. Slots are assigned at random to stake pools, weighted by how much ada is delegated to them, and the chosen pool produces the next block. Most slots stay empty, so a block appears roughly every 20 seconds. Because the choice is based on stake rather than computing power, running the network needs ordinary servers, not warehouses of mining hardware.",
      }),
    },
    {
      key: "eutxo",
      eyebrow: translate({ id: "whatIsCardano.how.eutxo.eyebrow", message: "Accounting" }),
      title: translate({ id: "whatIsCardano.how.eutxo.cardTitle", message: "The extended UTXO model" }),
      text: translate({
        id: "whatIsCardano.how.eutxo.text",
        message:
          "Cardano tracks ownership the way cash works, not the way a bank balance works. Your wallet holds a set of unspent notes (UTXOs), and a transaction consumes some notes and creates new ones. The model, called extended UTXO or eUTXO, lets your wallet work out exactly what a transaction will do and what it will cost before you sign it. There is no bidding for block space, and a simple transfer that would fail is rejected before it is submitted, so you do not pay for failures.",
      }),
    },
    {
      key: "programs",
      eyebrow: translate({ id: "whatIsCardano.how.programs.eyebrow", message: "Programs" }),
      title: translate({ id: "whatIsCardano.how.programs.cardTitle", message: "Native tokens and smart contracts" }),
      text: translate({
        id: "whatIsCardano.how.programs.text",
        message:
          "Tokens on Cardano are built into the ledger. Creating or transferring a token uses the same rules as ada, with no smart contract needed. Smart contracts are validator scripts that approve or reject a transaction someone has already built, written in languages such as Plutus and Aiken.",
      }),
    },
  ];
  return (
    <section id="how-it-works" className={styles.section}>
      <TitleWithText
        variant="block"
        headingLevel={2}
        tone="primary"
        eyebrow={translate({ id: "whatIsCardano.divider.howItWorks", message: "How it works" })}
        title={translate({ id: "whatIsCardano.how.title", message: "How does Cardano work?" })}
        description={translate({
          id: "whatIsCardano.how.intro",
          message:
            "Three ideas explain most of what happens on Cardano: how the network agrees on the next block, how it keeps track of who owns what, and how tokens and programs fit in.",
        })}
      />
      <div className={styles.featureGrid}>
        {cards.map((card, index) => (
          <FeatureCard
            key={card.key}
            eyebrow={card.eyebrow}
            number={String(index + 1).padStart(2, "0")}
            title={card.title}
          >
            {card.text}
          </FeatureCard>
        ))}
      </div>
    </section>
  );
}

function DifferentSection() {
  return (
    <div id="what-makes-it-different" className={styles.section}>
      <ProofPointsList
        eyebrow={translate({ id: "whatIsCardano.divider.different", message: "Why Cardano" })}
        title={translate({ id: "whatIsCardano.different.title", message: "What makes Cardano different?" })}
        description={translate({
          id: "whatIsCardano.different.text",
          message:
            "Seven design choices, made early and kept on purpose, shape how Cardano works today, from how you stake to how the network is governed.",
        })}
        cta={{
          label: translate({ id: "whatIsCardano.how.button", message: "Read how Cardano works" }),
          to: "/how-cardano-works",
        }}
        points={getProofPoints()}
      />
    </div>
  );
}

function GetStartedSection() {
  const steps = [
    {
      key: "wallet",
      to: "/what-is-a-wallet",
      title: translate({ id: "whatIsCardano.start.wallet.title", message: "Get a wallet" }),
      text: translate({ id: "whatIsCardano.start.wallet.text", message: "Your keys, your ada. Learn what a wallet is and pick one that fits you." }),
    },
    {
      key: "ada",
      to: "/where-to-get-ada",
      title: translate({ id: "whatIsCardano.start.ada.title", message: "Get ada" }),
      text: translate({ id: "whatIsCardano.start.ada.text", message: "Find trusted exchanges and other ways to get your first ada." }),
    },
    {
      key: "stake",
      to: "/stake-pool-delegation",
      title: translate({ id: "whatIsCardano.start.stake.title", message: "Stake your ada" }),
      text: translate({ id: "whatIsCardano.start.stake.text", message: "Delegate to a stake pool, help secure the network, earn rewards." }),
    },
    {
      key: "vote",
      to: "/governance",
      title: translate({ id: "whatIsCardano.start.vote.title", message: "Have your say" }),
      text: translate({ id: "whatIsCardano.start.vote.text", message: "Take part in governance and shape where Cardano goes next." }),
    },
    {
      key: "build",
      to: "https://developers.cardano.org",
      title: translate({ id: "whatIsCardano.start.build.title", message: "Build on Cardano" }),
      text: translate({ id: "whatIsCardano.start.build.text", message: "Head to the developer portal and ship your first project." }),
    },
  ];
  return (
    <section id="get-started" className={`${styles.section} ${styles.startRow}`}>
      <TitleWithText
        headingLevel={2}
        className={styles.startText}
        title={translate({ id: "whatIsCardano.start.title", message: "How do I start using Cardano?" })}
        description={translate({
          id: "whatIsCardano.start.outro",
          message:
            "Prefer a guided walk-through? The getting started page takes you from download to first transaction, and the [learning path](/learn) continues from there.",
        })}
        buttonLabel={translate({ id: "whatIsCardano.start.buttonStepByStep", message: "Start step by step" })}
        buttonLink="/get-started"
      />
      <GetStartedList
        label={translate({ id: "whatIsCardano.start.listLabel", message: "Get Started" })}
        steps={steps}
      />
    </section>
  );
}

function HistorySection() {
  return (
    <HistoryChapters
      id="history"
      className={styles.section}
      eyebrow={translate({ id: "whatIsCardano.divider.history", message: "History" })}
      title={translate({ id: "whatIsCardano.history.title", message: "Who created Cardano and who runs it now?" })}
      chapters={[
        {
          key: "then",
          eyebrow: translate({ id: "whatIsCardano.history.then.eyebrow", message: "Then · 2015–2017" }),
          title: translate({ id: "whatIsCardano.history.then.title", message: "The genesis" }),
          text: translate({
            id: "whatIsCardano.history.p1",
            message:
              "Cardano was started in 2015 by Charles Hoskinson and Jeremy Wood and launched in September 2017. Three organizations shared the work at genesis: IOHK (now IOG) built the software, the Cardano Foundation was set up to oversee and promote the ecosystem, and Emurgo focused on commercial adoption.",
          }),
          button: {
            label: translate({ id: "whatIsCardano.history.genesisButton", message: "Read about the genesis" }),
            to: "/genesis",
            variant: "outline",
          },
        },
        {
          key: "now",
          eyebrow: translate({ id: "whatIsCardano.history.now.eyebrow", message: "Now · since 2024" }),
          title: translate({ id: "whatIsCardano.history.now.title", message: "Run by the community" }),
          text: translate({
            id: "whatIsCardano.history.p2",
            message:
              "Today no single organization runs Cardano. Since the governance upgrades of 2024 and 2025, ada holders, delegated representatives, stake pool operators and a constitutional committee decide on protocol changes and treasury spending under a community-ratified [constitution](/constitution). Intersect, a member-based organization, coordinates development and maintenance. The network's evolution is recorded as a series of hard forks, each one an upgrade agreed by the community.",
          }),
          button: {
            label: translate({ id: "whatIsCardano.history.forksButton", message: "See every upgrade" }),
            to: "/roadmap#completed",
          },
        },
      ]}
    />
  );
}

function UsedForSection() {
  return (
    <section id="used-for" className={styles.useCasesBand}>
      <div className={styles.container}>
        <TitleWithText
          variant="block"
          headingLevel={2}
          tone="inverse"
          eyebrow={translate({ id: "whatIsCardano.divider.usedFor", message: "Use cases" })}
          title={translate({ id: "whatIsCardano.usedFor.title", message: "What is Cardano used for?" })}
        />
        <div className={styles.useCaseGrid}>
          <UseCaseCard
            art="04"
            artBackground="dark"
            link="/get-started"
            title={translate({ id: "whatIsCardano.usedFor.individuals.title", message: "For individuals" })}
            summary={translate({
              id: "whatIsCardano.usedFor.individuals.text",
              message:
                "Send and receive value anywhere, hold stablecoins, stake ada for rewards, collect and trade digital assets, and vote on how the network is run. Everything from a wallet you control.",
            })}
            buttonLabel={translate({ id: "whatIsCardano.usedFor.individuals.link", message: "See what you can do" })}
          />
          <UseCaseCard
            art="06"
            artBackground="dark"
            link="/solutions"
            title={translate({ id: "whatIsCardano.usedFor.business.title", message: "For businesses" })}
            summary={translate({
              id: "whatIsCardano.usedFor.business.text",
              message:
                "Issue tokens without writing a contract, settle payments with predictable fees, anchor documents and supply-chain data on a public ledger, and build applications on an open platform.",
            })}
            buttonLabel={translate({ id: "whatIsCardano.usedFor.business.link", message: "Solutions for enterprise" })}
          />
          <UseCaseCard
            art="02"
            artBackground="dark"
            link="/use-cases"
            title={translate({ id: "whatIsCardano.usedFor.public.title", message: "For the public sector" })}
            summary={translate({
              id: "whatIsCardano.usedFor.public.text",
              message:
                "Digital identity, verifiable credentials, transparent distribution of public funds and tamper-evident records, built on infrastructure no single vendor controls.",
            })}
            buttonLabel={translate({ id: "whatIsCardano.usedFor.public.link", message: "Explore use cases" })}
          />
        </div>
      </div>
    </section>
  );
}

export default function WhatIsCardano() {
  const allFaq = getWhatIsCardanoFAQ();
  const faq = FAQ_KEYS.map((key) => allFaq.find((item) => item.key === key)).filter(Boolean);
  return (
    <Layout
      wrapperClassName="web2026"
      title={translate({
        id: "whatIsCardano.meta.title",
        message: "What Is Cardano? A Beginner's Guide to the Cardano Blockchain",
      })}
      description={translate({
        id: "whatIsCardano.meta.description",
        message:
          "Cardano is a proof-of-stake blockchain platform for money, identity and governance. Learn how it works, what makes it different, what it is used for and how to get started.",
      })}
    >
      <Head>
        <script type="application/ld+json">{faqJsonLd(faq)}</script>
      </Head>
      <OpenGraphInfo />
      <SiteHero
        breadcrumb={[
          { label: translate({ id: "whatIsCardano.hero.crumb.learn", message: "Learn" }), to: "/learn" },
          { label: translate({ id: "whatIsCardano.hero.title", message: "What is Cardano?" }) },
        ]}
        title={translate({ id: "whatIsCardano.hero.title", message: "What is Cardano?" })}
        description={translate({
          id: "whatIsCardano.hero.description",
          message:
            "A proof-of-stake blockchain built on peer-reviewed research, run by stake pools around the world and governed by the people who hold ada.",
        })}
        inShort={translate({
          id: "whatIsCardano.intro.callout",
          message:
            "Cardano is a public, proof-of-stake blockchain. Anyone can use it to send ada, create tokens, run applications and vote on how the network itself evolves.",
        })}
        art="A"
      />
      <main className={styles.page}>
        <div className={styles.container}>
          <IntroSection />
          <AdaSection />
          <HowItWorksSection />
          <DifferentSection />
          <GetStartedSection />
          <HistorySection />
        </div>
        <UsedForSection />
        <div className={styles.container}>
          <FAQSection data={faq} className={styles.faq} />
        </div>
        <PageCTA
          theme="brand"
          illustration="05"
          className={styles.cta}
          title={translate({
            id: "whatIsCardano.cta.title",
            message: "Think you have the basics down? Take the Cardano quiz.",
          })}
          buttonText={translate({ id: "whatIsCardano.cta.startQuiz", message: "Start the Quiz" })}
          href="/quiz"
        />
      </main>
    </Layout>
  );
}
