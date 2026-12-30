import { translate } from "@docusaurus/Translate";
import FeatureIcon from "@site/src/components/Layout/FeatureIcon";

// Shared between /what-is-cardano (all seven) and the homepage (a subset).
// Strings are literal translate() calls so Crowdin can extract them. Copy and
// icons follow the Figma "What makes Cardano different?" block.
export function getProofPoints() {
  return [
    {
      key: "staking",
      icon: <FeatureIcon name="wallet" />,
      title: translate({ id: "whatIsCardano.proof.staking.title", message: "Staking without strings" }),
      tagline: translate({ id: "whatIsCardano.proof.staking.label", message: "Liquid staking" }),
      text: translate({
        id: "whatIsCardano.proof.staking.summary",
        message:
          "Delegate ada to a stake pool and it never leaves your wallet. No lock-up, no minimum and no slashing: spend or re-delegate any time.",
      }),
    },
    {
      key: "eutxo",
      icon: <FeatureIcon name="gear" />,
      title: translate({ id: "whatIsCardano.proof.eutxo.title", message: "Predictable by design" }),
      tagline: translate({ id: "whatIsCardano.proof.eutxo.label", message: "Extended UTXO" }),
      text: translate({
        id: "whatIsCardano.proof.eutxo.summary",
        message:
          "Every transaction can be checked before it's submitted, and fees follow a fixed formula set by protocol parameters, not an auction.",
      }),
    },
    {
      key: "tokens",
      icon: <FeatureIcon name="block" />,
      title: translate({ id: "whatIsCardano.proof.tokens.title", message: "Tokens built into the chain" }),
      tagline: translate({ id: "whatIsCardano.proof.tokens.tagline", message: "Native assets" }),
      text: translate({
        id: "whatIsCardano.proof.tokens.summary",
        message:
          "Stablecoins, NFTs and other tokens are handled by the ledger itself, with the same security as ada. No contract is needed to move them.",
      }),
    },
    {
      key: "decentralized",
      icon: <FeatureIcon name="link" />,
      title: translate({ id: "whatIsCardano.proof.decentralized.title", message: "Decentralized by design" }),
      tagline: translate({ id: "whatIsCardano.proof.decentralized.tagline", message: "Independent pools" }),
      text: translate({
        id: "whatIsCardano.proof.decentralized.summary",
        message:
          "Around a thousand stake pools run by hundreds of independent operators, with rewards that discourage any one pool from growing too large.",
      }),
    },
    {
      key: "research",
      icon: <FeatureIcon name="doc" />,
      title: translate({ id: "whatIsCardano.proof.research.title", message: "Backed by research" }),
      tagline: translate({ id: "whatIsCardano.proof.research.label", message: "Peer reviewed" }),
      text: translate({
        id: "whatIsCardano.proof.research.summary",
        message:
          "Core protocols were published and peer reviewed before they were built. The node is written in Haskell and checked with formal methods.",
      }),
    },
    {
      key: "governance",
      icon: <FeatureIcon name="talent" />,
      title: translate({ id: "whatIsCardano.proof.governance.title", message: "Governed on the chain itself" }),
      tagline: translate({ id: "whatIsCardano.proof.governance.label", message: "On-chain governance" }),
      text: translate({
        id: "whatIsCardano.proof.governance.summary",
        message:
          "Protocol changes and treasury spending are proposed and decided on-chain by ada holders, DReps, stake pool operators and a constitutional committee.",
      }),
    },
    {
      key: "regulation",
      icon: <FeatureIcon name="eye" />,
      title: translate({ id: "whatIsCardano.proof.regulation.title", message: "Ready for regulation" }),
      tagline: translate({ id: "whatIsCardano.proof.regulation.tagline", message: "MiCA disclosures" }),
      text: translate({
        id: "whatIsCardano.proof.regulation.summary",
        message:
          "Ada is covered by white papers aligned with the EU's Markets in Crypto-Assets regulation: the disclosures institutions look for.",
      }),
    },
  ];
}
