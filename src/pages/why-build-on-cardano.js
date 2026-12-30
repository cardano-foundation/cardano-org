import React from "react";
import { translate } from "@docusaurus/Translate";
import { FaCode } from "react-icons/fa";
import ExplainerPage from "@site/src/components/Layout/ExplainerPage";
import Divider from "@site/src/components/Layout/Divider";
import TitleWithText from "@site/src/components/Layout/TitleWithText";
import HighlightCallout from "@site/src/components/Layout/HighlightCallout";
import DottedImageWithText from "@site/src/components/Layout/DottedImageWithText";
import LinkCardRow from "@site/src/components/Layout/LinkCardRow";
import SpacerBox from "@site/src/components/Layout/SpacerBox";
import CategoryPanelsCarousel from "@site/src/components/CategoryPanelsCarousel";
import FundingStats from "@site/src/components/FundingPrograms/FundingStats";
import { getWhyBuildFAQ } from "@site/src/data/whyBuildFAQ";

const PORTAL_URL = "https://developers.cardano.org";
const ETHEREUM_GUIDE_URL = `${PORTAL_URL}/docs/developers/cardano-for-ethereum-developers/`;

function ModelSection() {
  return (
    <>
      <Divider id="model" text={translate({ id: "whyBuild.divider.model", message: "The model" })} />
      <TitleWithText headingLevel={2}
        title={translate({ id: "whyBuild.model.title", message: "What is different about building on Cardano?" })}
        description={[
          translate({
            id: "whyBuild.model.p1",
            message:
              "Cardano keeps value and application state in unspent transaction outputs, the [eUTXO](/glossary/eutxo) model. A smart contract is a [validator](/glossary/validator): a script that approves or rejects a transaction. It has no storage of its own and it never calls another contract. State lives in a [datum](/glossary/datum) attached to an output, and changing it means spending that output and creating a new one.",
          }),
          translate({
            id: "whyBuild.model.p2",
            message:
              "Your application builds the whole transaction off chain, with every input and output, and the validator only checks it. Because the script sees nothing but that transaction, you can run it locally and know the result and the fee before anyone signs. A transaction can still be rejected if one of its inputs was spent first, and in that case no fee is charged.",
          }),
          translate({
            id: "whyBuild.model.p3",
            message:
              "One transaction can spend from several scripts and mint under several policies at once. Each validator runs independently, all of them must pass, and the transaction succeeds or fails as a whole.",
          }),
        ]}
        headingDot={true}
        buttonLabel={translate({ id: "whyBuild.model.button", message: "How smart contracts work" })}
        buttonLink="/smart-contracts"
      />
    </>
  );
}

function BuiltInSection() {
  return (
    <>
      <Divider id="built-in" text={translate({ id: "whyBuild.divider.builtIn", message: "Built in" })} />
      <TitleWithText headingLevel={2}
        title={translate({ id: "whyBuild.builtIn.title", message: "What do you not need a contract for?" })}
        description={translate({
          id: "whyBuild.builtIn.intro",
          message: "Several things that take a contract on many other chains are functions of the Cardano ledger.",
        })}
        headingDot={true}
      />
      <DottedImageWithText
        imageName="finance"
        title={translate({ id: "whyBuild.builtIn.tokens.title", message: "Tokens" })}
        text={[
          translate({
            id: "whyBuild.builtIn.tokens.text",
            message:
              "Tokens are native to the ledger. A [native token](/glossary/native-token) travels in the same outputs as ada, and sending it is an ordinary transaction with no contract call and no approval step. Minting and burning are controlled by a policy, which can be a simple script or a full validator.",
          }),
        ]}
        headingDot={true}
      />
      <DottedImageWithText
        imageName="people"
        title={translate({ id: "whyBuild.builtIn.scripts.title", message: "Multi-signature and time locks" })}
        text={[
          translate({
            id: "whyBuild.builtIn.scripts.text",
            message:
              "Native scripts cover required signatures, m-of-n rules, and time locks without any Plutus code. That is enough for shared wallets and for tokens whose minting closes after a deadline.",
          }),
        ]}
        headingDot={true}
      />
      <DottedImageWithText
        imageName="chains"
        title={translate({ id: "whyBuild.builtIn.batch.title", message: "Many payments in one transaction" })}
        text={[
          translate({
            id: "whyBuild.builtIn.batch.text",
            message:
              "A transaction can have many inputs and outputs, so paying a list of recipients or moving several tokens at once takes one transaction and one fee.",
          }),
        ]}
        headingDot={true}
      />
      <TitleWithText headingLevel={2}
        description={translate({
          id: "whyBuild.builtIn.outro",
          message:
            "Staking is a ledger feature as well. Delegated ada stays in the wallet and stays spendable, with no lock-up period and no slashing. See [staking and delegation](/stake-pool-delegation).",
        })}
      />
    </>
  );
}

function TradeOffsSection() {
  return (
    <>
      <Divider id="trade-offs" text={translate({ id: "whyBuild.divider.tradeOffs", message: "Trade-offs" })} />
      <TitleWithText headingLevel={2}
        title={translate({ id: "whyBuild.tradeOffs.title", message: "What is harder than on an account-based chain?" })}
        description={[
          translate({
            id: "whyBuild.tradeOffs.intro",
            message: "The model has costs, and it helps to know them before you commit.",
          }),
          translate({
            id: "whyBuild.tradeOffs.state",
            message:
              "**Shared state needs design.** If many users have to update the same output, for example one global pool, their transactions compete for it. One succeeds and the others have to be rebuilt. Protocols avoid this with one output per user, state split across several outputs, or batching, where users place orders and many of them are settled in one transaction. Each pattern has its own trade-offs.",
          }),
          translate({
            id: "whyBuild.tradeOffs.offChain",
            message:
              "**More work happens off chain.** The validator checks a state transition and your code has to construct it. A typical DApp needs transaction building, UTXO selection, and usually an indexer to find its own outputs. Client SDKs take over much of this, and there is still more off-chain code than most EVM developers expect.",
          }),
          translate({
            id: "whyBuild.tradeOffs.habits",
            message:
              "**Solidity habits do not carry over.** There is no contract storage, no mapping type, no call from one contract into another, and no block timestamp inside a script. Time rules use the transaction's validity interval. Existing EVM code needs a redesign around outputs before it runs here.",
          }),
          translate({
            id: "whyBuild.tradeOffs.limits",
            message:
              "**Scripts run within fixed limits.** Protocol parameters cap the size of a transaction and the memory and CPU steps its scripts may use, and each block has a budget of its own. A large computation has to be split across transactions, or done off chain and only verified on chain.",
          }),
        ]}
        headingDot={true}
        buttonLabel={translate({ id: "whyBuild.tradeOffs.button", message: "Ethereum developer guide" })}
        buttonLink={ETHEREUM_GUIDE_URL}
      />
    </>
  );
}

function ToolsSection() {
  return (
    <>
      <Divider id="tools" text={translate({ id: "whyBuild.divider.tools", message: "Languages and tools" })} />
      <TitleWithText headingLevel={2}
        title={translate({ id: "whyBuild.tools.title", message: "Which languages and tools will I use?" })}
        description={[
          translate({
            id: "whyBuild.tools.p1",
            message:
              "On-chain code is written in a high-level language and compiled to Untyped Plutus Core, the bytecode every node executes. [Aiken](/glossary/aiken) was built for Cardano and is the usual starting point: more than 75% of respondents in the [2025 developer ecosystem survey](https://cardanofoundation.org/blog/2025-developer-ecosystem-survey-results) reported using it. Plinth suits Haskell teams, Plutarch is used where execution cost matters most, OpShin brings a subset of Python, and Scalus brings Scala.",
          }),
          translate({
            id: "whyBuild.tools.p2",
            message:
              "Off-chain code can stay in the language your team already uses. Mesh and Evolution SDK cover TypeScript, PyCardano covers Python, and there are libraries for Rust, Go, Java, .NET, Swift, and more.",
          }),
          translate({
            id: "whyBuild.tools.p3",
            message:
              "You develop against a local devnet or the public testnets, Preview and Preprod, with free test ada from a faucet. Real ada is only needed once you launch on mainnet.",
          }),
        ]}
        headingDot={true}
        buttonLabel={translate({ id: "whyBuild.tools.button", message: "Browse builder tools" })}
        buttonLink={`${PORTAL_URL}/tools`}
      />
    </>
  );
}

function CostSection() {
  return (
    <>
      <Divider id="cost" text={translate({ id: "whyBuild.divider.cost", message: "Cost" })} />
      <TitleWithText headingLevel={2}
        title={translate({ id: "whyBuild.cost.title", message: "What will it cost to run?" })}
        description={[
          translate({
            id: "whyBuild.cost.p1",
            message:
              "Fees follow a formula set by protocol parameters: a fixed part, a part per byte of the transaction, a charge for the size of any reference scripts it uses, and a price per unit of memory and CPU steps for Plutus scripts. There is no fee auction. The fee your code calculates is the fee the user pays, and under heavy load a transaction may wait longer while its fee stays the same.",
          }),
          translate({
            id: "whyBuild.cost.p2",
            message:
              "Two costs surprise newcomers. Every output has to carry a minimum amount of ada that grows with its size, so data stored in datums ties up ada until the output is spent. A transaction that runs a Plutus script also has to put up [collateral](/glossary/collateral), which is taken only if the script fails on chain. Evaluating the script before submitting makes that rare.",
          }),
        ]}
        headingDot={true}
        buttonLabel={translate({ id: "whyBuild.cost.button", message: "How fees work" })}
        buttonLink="/fees-and-transactions"
      />
    </>
  );
}

// Showcase categories for the examples: the most active ones first, governance
// last. Overlaps with /smart-contracts in dex and lending.
const ECOSYSTEM_CATEGORIES = ["dex", "lending", "wallet", "minting", "governance"];

function EcosystemSection() {
  return (
    <>
      <Divider id="ecosystem" text={translate({ id: "whyBuild.divider.ecosystem", message: "Ecosystem" })} />
      <TitleWithText headingLevel={2}
        title={translate({ id: "whyBuild.ecosystem.title", message: "Who else is building, and how is work funded?" })}
        description={translate({
          id: "whyBuild.ecosystem.p1",
          message:
            "The [app showcase](/apps) lists more than a hundred applications. These are a few examples by category, ranked by on-chain activity where that data exists.",
        })}
        headingDot={true}
      />
      <CategoryPanelsCarousel categories={ECOSYSTEM_CATEGORIES} ariaLabel={translate({ id: "whyBuild.ecosystem.carouselLabel", message: "Example applications by category" })} />
      <SpacerBox size="small" />
      <TitleWithText headingLevel={2}
        description={[
          translate({
            id: "whyBuild.ecosystem.p2",
            message:
              "The node, the contract languages, and the SDKs named on this page are open source. The Cardano Foundation runs a yearly developer survey and publishes the results. In the [2025 edition](https://cardanofoundation.org/blog/2025-developer-ecosystem-survey-results) 109 developers responded, almost 45% of them had worked in other blockchain ecosystems, and they named higher throughput and better documentation as the most pressing technical priorities.",
          }),
          translate({
            id: "whyBuild.ecosystem.p3",
            message:
              "Funding comes from several directions: Project Catalyst grants, withdrawals from the on-chain treasury, and accelerator and venture programs. Hackathons are listed on the [developer portal](https://developers.cardano.org/hackathons/).",
          }),
        ]}
      />
      <FundingStats />
      <TitleWithText headingLevel={2}
        buttonLabel={translate({ id: "whyBuild.ecosystem.button", message: "Grants and funding" })}
        buttonLink="/grants-funding"
      />
    </>
  );
}

function StartSection() {
  return (
    <>
      <Divider id="start" text={translate({ id: "whyBuild.divider.start", message: "Next steps" })} />
      <TitleWithText headingLevel={2}
        title={translate({ id: "whyBuild.start.title", message: "Where do I start?" })}
        description={translate({
          id: "whyBuild.start.text",
          message: "Pick the entry point that fits where you come from.",
        })}
        headingDot={true}
      />
      <LinkCardRow
        items={[
          {
            to: `${PORTAL_URL}/docs/developers/`,
            label: translate({ id: "whyBuild.start.curriculum", message: "Developer curriculum" }),
          },
          {
            to: ETHEREUM_GUIDE_URL,
            label: translate({ id: "whyBuild.start.ethereum", message: "Coming from Ethereum?" }),
          },
          {
            to: "https://www.addevent.com/calendar/TG807216",
            label: translate({ id: "whyBuild.start.officeHours", message: "Weekly office hours" }),
          },
          {
            to: "/developers",
            label: translate({ id: "whyBuild.start.resources", message: "All developer resources" }),
          },
        ]}
      />
      <SpacerBox size="medium" />
    </>
  );
}

export default function WhyBuildOnCardano() {
  const faq = getWhyBuildFAQ();
  return (
    <ExplainerPage
      pageName="why-build-on-cardano"
      title={translate({
        id: "whyBuild.meta.title",
        message: "Why Build on Cardano? What Changes for Developers",
      })}
      description={translate({
        id: "whyBuild.meta.description",
        message:
          "How building on Cardano differs from account-based chains: the eUTXO model, built-in ledger features, trade-offs, tools, costs, and where to start.",
      })}
      hero={{
        title: translate({ id: "whyBuild.hero.title", message: "Why build on Cardano?" }),
        description: translate({
          id: "whyBuild.hero.description",
          message: "What changes for a developer, what gets easier, what gets harder, and where to start.",
        }),
        bannerType: "starburst",
      }}
      faq={faq}
      cta={{
        title: translate({ id: "whyBuild.cta.title", message: "Ready to write your first transaction?" }),
        buttonLabel: translate({ id: "whyBuild.cta.button", message: "Developer portal" }),
        buttonLink: PORTAL_URL,
      }}
    >
      {/* With the 20px of the zoom background, the usual space below a hero. */}
      <div style={{ paddingTop: "clamp(var(--site-space-lg), 4vw, var(--site-space-xl))" }}>
        <HighlightCallout icon={<FaCode />}>
          {translate({
            id: "whyBuild.intro.callout",
            message:
              "This page is for developers who already know another blockchain and want to judge whether Cardano fits their project. It explains how building here differs. Tutorials and tooling are on the developer portal.",
          })}
        </HighlightCallout>
      </div>
      <SpacerBox size="small" />
      <ModelSection />
      <BuiltInSection />
      <TradeOffsSection />
      <ToolsSection />
      <CostSection />
      <EcosystemSection />
      <StartSection />
    </ExplainerPage>
  );
}
