import { translate } from "@docusaurus/Translate";

// FAQ of /node-diversity, as literal translate() calls so the strings reach
// Crowdin. FAQSection and ExplainerPage render it through their faq/data prop.
export function getNodeDiversityFAQ() {
  return [
    {
      question: translate({ id: "nodeDiversity.faq.safe.q", message: "Is it safe to run an alternative node on mainnet?" }),
      answer: [
        translate({
          id: "nodeDiversity.faq.safe.a",
          message:
            "Most alternative nodes are marked as pre-release by their own teams, and some advise against producing mainnet blocks with real funds. Take the notes in each README seriously, start on preview or preprod, and run an alternative node as a relay before you let it produce blocks.",
        }),
      ],
    },
    {
      question: translate({ id: "nodeDiversity.faq.disagree.q", message: "What happens if two implementations disagree?" }),
      answer: [
        translate({
          id: "nodeDiversity.faq.disagree.a",
          message:
            "Nodes that judge a block or a transaction differently can end up following different chains until the bug is fixed. How much of the network is affected depends on how much stake runs the diverging software. That is why a broad spread across implementations and a shared test base both matter.",
        }),
        translate({
          id: "nodeDiversity.faq.disagree.example",
          message:
            "This happened in November 2025 between two versions of cardano-node: a bug in one version range accepted a transaction that the others rejected, and the chain split for about 14.5 hours until fixed releases were rolled out. [Read the summary of the incident](/news/2025-11-23-cardano-mainnet-incident/).",
        }),
      ],
    },
    {
      question: translate({ id: "nodeDiversity.faq.rules.q", message: "Who defines the rules?" }),
      answer: [
        translate({
          id: "nodeDiversity.faq.rules.a",
          message:
            "The rules are written down in the protocol specifications and in Cardano Improvement Proposals (CIPs), which every implementation follows. Changes to the protocol go through Cardano's on-chain [governance](/governance).",
        }),
      ],
    },
    {
      question: translate({ id: "nodeDiversity.faq.delegate.q", message: "Do I need a different node to delegate my ada?" }),
      answer: [
        translate({
          id: "nodeDiversity.faq.delegate.a",
          message:
            "No. Delegation works the same whichever software your stake pool runs. Wallets and delegators do not need to change anything.",
        }),
      ],
    },
    {
      question: translate({ id: "nodeDiversity.faq.which.q", message: "How do I know which software a pool runs?" }),
      answer: [
        translate({
          id: "nodeDiversity.faq.which.a",
          message:
            "Pools can signal it with a CIP-0203 tag in the headers of the blocks they produce. The tag is voluntary and set by the pool's own software, so it is an indication that nobody can verify. [Kleio](https://kleioscan.com/#/mainnet/nodes) lists the tags per pool and epoch.",
        }),
      ],
    },
  ];
}
