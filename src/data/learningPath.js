import { translate } from "@docusaurus/Translate";
import { academyUrl } from "@site/src/data/quiz/academy";

// The Cardano Academy item in the go-deeper stage and the bottom-of-page CTA
// link to the same landing page but need distinct utm_content values so
// analytics can tell the two entry points apart.
export const ACADEMY_CARD_URL = academyUrl("landing", { medium: "learn", campaign: "learn_hub", content: "go-deeper-card" });
export const ACADEMY_CTA_URL = academyUrl("landing", { medium: "learn", campaign: "learn_hub", content: "page-cta" });

const quizCaption = () =>
  translate({ id: "learn.stage.quizCaption", message: "Five questions to check what you know." });

// The five stages of /learn. Only routes that exist may appear here, the
// site build fails on broken links. New explainer pages join a stage by
// adding an item, the page itself does not change.
//
// `illustration` is the Hero Spot (01 to 30, Figma "Illustration / Hero
// Spot" 1075:4940) each topic card shows. Every card has its own spot, so a
// new card takes one of the unused spots (29 at the moment) before reusing one.
//
// `quiz.quizIds` are ids from src/data/quiz/catalog.js. One id opens that
// quiz, several ids open one run drawn from all of their questions.
export function getLearningPath() {
  return [
    {
      key: "start",
      anchor: "start",
      level: "beginner",
      title: translate({ id: "learn.stage.start.title", message: "Start here" }),
      intro: translate({ id: "learn.stage.start.intro", message: "What Cardano is, what ada is, and the one tool you need to use either of them." }),
      quiz: {
        quizIds: ["basics"],
        label: translate({ id: "learn.stage.start.quizLabel", message: "Basics quiz" }),
        caption: quizCaption(),
      },
      items: [
        { key: "what-is-cardano", illustration: "01", href: "/what-is-cardano", title: translate({ id: "learn.item.whatIsCardano.title", message: "What is Cardano?" }), text: translate({ id: "learn.item.whatIsCardano.summary", message: "The platform in plain terms." }) },
        { key: "what-is-ada", illustration: "02", href: "/what-is-ada", title: translate({ id: "learn.item.whatIsAda.title", message: "What is ada?" }), text: translate({ id: "learn.item.whatIsAda.summary", message: "The network’s currency, its uses and how to get it." }) },
        { key: "what-is-a-wallet", illustration: "08", href: "/what-is-a-wallet", title: translate({ id: "learn.item.whatIsAWallet.title", message: "What is a wallet?" }), text: translate({ id: "learn.item.whatIsAWallet.summary", message: "Keys, wallet types, recovery phrases and staying safe." }) },
        { key: "get-started", illustration: "04", href: "/get-started", title: translate({ id: "learn.item.getStarted.title", message: "Get started" }), text: translate({ id: "learn.item.getStarted.summary", message: "A guided walk-through from download to first transaction." }) },
      ],
    },
    {
      key: "use",
      anchor: "use",
      level: "beginner",
      title: translate({ id: "learn.stage.use.title", message: "Use Cardano" }),
      intro: translate({ id: "learn.stage.use.summary", message: "Pick a wallet, get ada, keep it safe and put it to work." }),
      quiz: {
        quizIds: ["wallets", "security"],
        label: translate({ id: "learn.stage.use.quizLabel", message: "Wallets and security quiz" }),
        caption: quizCaption(),
      },
      items: [
        { key: "wallets", illustration: "05", href: "/wallets", title: translate({ id: "learn.item.wallets.title", message: "Find a wallet" }), text: translate({ id: "learn.item.wallets.text", message: "Compare wallets by platform, features and hardware support." }) },
        { key: "where-to-get-ada", illustration: "07", href: "/where-to-get-ada", title: translate({ id: "learn.item.whereToGetAda.title", message: "Where to get ada" }), text: translate({ id: "learn.item.whereToGetAda.summary", message: "The network’s currency, its uses and how to get it." }) },
        { key: "common-scams", illustration: "03", href: "/common-scams", title: translate({ id: "learn.item.commonScams.title", message: "Protect your ada" }), text: translate({ id: "learn.item.commonScams.text", message: "The scams that catch newcomers, and how to spot them." }) },
        { key: "delegation", illustration: "09", href: "/stake-pool-delegation", title: translate({ id: "learn.item.delegation.title", message: "Delegate your ada" }), text: translate({ id: "learn.item.delegation.text", message: "Earn rewards by delegating to a stake pool, without giving up custody." }) },
        { key: "apps", illustration: "10", href: "/apps", title: translate({ id: "learn.item.apps.title", message: "Explore apps" }), text: translate({ id: "learn.item.apps.summary", message: "Curated wallets, exchanges, DeFi, identify and more." }) },
      ],
    },
    {
      key: "technology",
      anchor: "technology",
      level: "intermediate",
      title: translate({ id: "learn.stage.technology.title", message: "Understand the technology" }),
      intro: translate({ id: "learn.stage.technology.intro", message: "How the network reaches agreement, how it scales and how it changes over time." }),
      quiz: {
        quizIds: ["technical"],
        label: translate({ id: "learn.stage.technology.quizLabel", message: "Technical quiz" }),
        caption: quizCaption(),
      },
      items: [
        { key: "how-cardano-works", illustration: "15", href: "/how-cardano-works", title: translate({ id: "learn.item.howCardanoWorks.title", message: "How Cardano works" }), text: translate({ id: "learn.item.howCardanoWorks.text", message: "Consensus, ledger, tokens, programs and upgrades, step by step." }) },
        { key: "smart-contracts", illustration: "14", href: "/smart-contracts", title: translate({ id: "learn.item.smartContracts.title", message: "Smart contracts and DApps" }), text: translate({ id: "learn.item.smartContracts.text", message: "What a contract is, how Cardano runs it and how to use a DApp safely." }) },
        { key: "defi", illustration: "26", href: "/defi", title: translate({ id: "learn.item.defi.label", message: "DeFi Cardano" }), text: translate({ id: "learn.item.defi.text", message: "Swap, lend, borrow and earn with open applications, and the risks to know." }) },
        { key: "stablecoins", illustration: "27", href: "/stablecoins", title: translate({ id: "learn.item.stablecoins.title", message: "Stablecoins" }), text: translate({ id: "learn.item.stablecoins.text", message: "Stable value on Cardano: how the main stablecoins work and where to use them." }) },
        { key: "ouroboros", illustration: "30", href: "/ouroboros", title: translate({ id: "learn.item.ouroboros.title", message: "Ouroboros" }), text: translate({ id: "learn.item.ouroboros.text", message: "The proof-of-stake protocol behind every block." }) },
        { key: "layer-2", illustration: "28", href: "/layer-2", title: translate({ id: "learn.item.layer2.title", message: "Layer 2" }), text: translate({ id: "learn.item.layer2.text", message: "Hydra, Midnight and the other networks that extend Cardano." }) },
        { key: "hardforks", illustration: "06", href: "/roadmap", title: translate({ id: "learn.item.hardforks.title", message: "Hard forks" }), text: translate({ id: "learn.item.hardforks.text", message: "Every protocol upgrade since launch, and how upgrades happen." }) },
        { key: "glossary", illustration: "17", href: "/glossary", title: translate({ id: "learn.item.glossary.title", message: "Glossary" }), text: translate({ id: "learn.item.glossary.text", message: "Every Cardano term, explained in plain language, with mental models where they help." }) },
      ],
    },
    {
      key: "take-part",
      anchor: "take-part",
      level: "intermediate",
      title: translate({ id: "learn.stage.takePart.title", message: "Take part" }),
      intro: translate({ id: "learn.stage.takePart.intro", message: "Every ada carries a vote and a stake. Here is how to use both." }),
      quiz: {
        quizIds: ["governance", "staking"],
        label: translate({ id: "learn.stage.takePart.quizLabel", message: "Governance and staking quiz" }),
        caption: quizCaption(),
      },
      items: [
        { key: "governance", illustration: "11", href: "/governance", title: translate({ id: "learn.item.governance.title", message: "Governance" }), text: translate({ id: "learn.item.governance.text", message: "How on-chain governance works and where to start." }) },
        { key: "delegate-votes", illustration: "12", href: "/governance/delegate", title: translate({ id: "learn.item.delegateVotes.title", message: "Delegate your voting power" }), text: translate({ id: "learn.item.delegateVotes.summary", message: "Find a representatives who votes the way you would." }) },
        { key: "treasury", illustration: "13", href: "/governance/treasury", title: translate({ id: "learn.item.treasury.title", message: "The treasury" }), text: translate({ id: "learn.item.treasury.text", message: "How the community fund is filled and spent." }) },
        { key: "constitution", illustration: "16", href: "/constitution", title: translate({ id: "learn.item.constitution.title", message: "The constitution" }), text: translate({ id: "learn.item.constitution.text", message: "The rules the community ratified, in full." }) },
        { key: "spo", illustration: "18", href: "/stake-pool-operation", title: translate({ id: "learn.item.spo.title", message: "Run a stake pool" }), text: translate({ id: "learn.item.spo.summary", message: "What is takes to operate a pool and produce blocks." }) },
        { key: "calculator", illustration: "19", href: "/calculator", title: translate({ id: "learn.item.calculator.title", message: "Staking calculator" }), text: translate({ id: "learn.item.calculator.text", message: "Estimate rewards for delegating or running a pool." }) },
      ],
    },
    {
      key: "go-deeper",
      anchor: "go-deeper",
      level: "advanced",
      title: translate({ id: "learn.stage.goDeeper.title", message: "Go deeper" }),
      intro: translate({ id: "learn.stage.goDeeper.intro", message: "Research, data and courses for people who want the full picture." }),
      items: [
        { key: "research", illustration: "20", href: "/research", title: translate({ id: "learn.item.research.title", message: "Research" }), text: translate({ id: "learn.item.research.text", message: "The peer-reviewed papers Cardano is built on." }) },
        { key: "insights", illustration: "21", href: "/insights", title: translate({ id: "learn.item.insights.title", message: "Insights" }), text: translate({ id: "learn.item.insights.summary", message: "On-chain or regularly refreshed data," }) },
        { key: "genesis", illustration: "22", href: "/genesis", title: translate({ id: "learn.item.genesis.title", message: "Genesis" }), text: translate({ id: "learn.item.genesis.text", message: "The genesis distribution: how ada was first allocated." }) },
        { key: "entities", illustration: "23", href: "/entities", title: translate({ id: "learn.item.entities.title", message: "Entities" }), text: translate({ id: "learn.item.entities.text", message: "Organizations building on Cardano today." }) },
        { key: "academy", illustration: "24", href: ACADEMY_CARD_URL, title: translate({ id: "learn.item.academy.title", message: "Cardano Academy" }), text: translate({ id: "learn.item.academy.text", message: "Free, self-paced courses with certificates." }) },
        { key: "whyBuild", illustration: "29", href: "/why-build-on-cardano", title: translate({ id: "learn.item.whyBuild.title", message: "Why build on Cardano?" }), text: translate({ id: "learn.item.whyBuild.text", message: "What changes for developers coming from other chains." }) },
        { key: "developers", illustration: "25", href: "https://developers.cardano.org", title: translate({ id: "learn.item.developers.title", message: "Developer portal" }), text: translate({ id: "learn.item.developers.text", message: "Build on Cardano, from first transaction to smart contracts." }) },
      ],
    },
  ];
}

const LEVEL_LABELS = {
  beginner: () => translate({ id: "learn.level.beginner", message: "Beginner" }),
  intermediate: () => translate({ id: "learn.level.intermediate", message: "Intermediate" }),
  advanced: () => translate({ id: "learn.level.advanced", message: "Advanced" }),
};

export function getLevelLabel(level) {
  return (LEVEL_LABELS[level] || LEVEL_LABELS.beginner)();
}
