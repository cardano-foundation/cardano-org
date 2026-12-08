import { translate } from "@docusaurus/Translate";

// Same shape as the JSON FAQ files, but as literal translate() calls so the
// strings reach Crowdin. FAQSection renders it through its data prop.
export function getWhyBuildFAQ() {
  return [
    {
      question: translate({
        id: "whyBuild.faq.evm.q",
        message: "Can I reuse Solidity or EVM code?",
      }),
      answer: [
        translate({
          id: "whyBuild.faq.evm.a",
          message:
            "Not directly. Cardano does not run EVM bytecode, and the account model that Solidity assumes does not exist here. The business logic carries over, while the contract structure has to be redesigned around outputs. The developer portal has a [guide for Ethereum developers](https://developers.cardano.org/docs/developers/cardano-for-ethereum-developers/) that maps Solidity habits to their Cardano counterparts.",
        }),
      ],
    },
    {
      question: translate({
        id: "whyBuild.faq.haskell.q",
        message: "Do I need to learn Haskell?",
      }),
      answer: [
        translate({
          id: "whyBuild.faq.haskell.a",
          message:
            "No. Aiken, the usual starting point, borrows its syntax from Rust, Elm, and Gleam, and OpShin and Scalus let Python and Scala teams stay in their language. Off-chain code can be TypeScript, Python, or another language with an SDK. Haskell is only needed for Plinth and Plutarch.",
        }),
      ],
    },
    {
      question: translate({
        id: "whyBuild.faq.concurrency.q",
        message: "How do DApps handle many users at once?",
      }),
      answer: [
        translate({
          id: "whyBuild.faq.concurrency.a",
          message:
            "They avoid sending everyone through a single output. Common designs give each user an output of their own, split shared state across several outputs, or collect orders and settle many of them in one batch transaction. Transactions that touch different outputs do not block each other.",
        }),
      ],
    },
    {
      question: translate({
        id: "whyBuild.faq.failure.q",
        message: "What does a failed transaction cost?",
      }),
      answer: [
        translate({
          id: "whyBuild.faq.failure.a",
          message:
            "A transaction that is already invalid when it reaches a node, for example because an input was spent in the meantime, is rejected and costs nothing. If a Plutus script fails during on-chain validation, the collateral is taken in place of the fee. Evaluating the script before signing makes that rare.",
        }),
      ],
    },
    {
      question: translate({
        id: "whyBuild.faq.upgrade.q",
        message: "Can a deployed contract be upgraded?",
      }),
      answer: [
        translate({
          id: "whyBuild.faq.upgrade.a",
          message:
            "A script is identified by the hash of its code, so the code behind an address never changes. Projects upgrade by publishing a new script and moving funds under rules the old one allows. The [smart contracts page](/smart-contracts) covers this in more detail.",
        }),
      ],
    },
    {
      question: translate({
        id: "whyBuild.faq.testnet.q",
        message: "Is there a testnet?",
      }),
      answer: [
        translate({
          id: "whyBuild.faq.testnet.a",
          message:
            "Yes. Preview and Preprod are public testnets with free test ada from a faucet, and a local devnet runs the same node software on your own machine. The developer portal recommends Preprod as the default for development.",
        }),
      ],
    },
  ];
}
