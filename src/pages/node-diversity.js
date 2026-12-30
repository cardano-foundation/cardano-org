import React from "react";
import { translate } from "@docusaurus/Translate";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import ExplainerPage from "@site/src/components/Layout/ExplainerPage";
import Divider from "@site/src/components/Layout/Divider";
import TitleWithText from "@site/src/components/Layout/TitleWithText";
import SpacerBox from "@site/src/components/Layout/SpacerBox";
import Grid from "@site/src/components/Layout/Grid";
import Layer2Card from "@site/src/components/Layer2Card";
import {
  REVIEWED_ON,
  getNodeImplementations,
  getStageInfo,
  getLicenseLabel,
  getOpenSourceInfo,
} from "@site/src/data/nodeDiversity";
import { getNodeDiversityFAQ } from "@site/src/data/nodeDiversityFAQ";

const KLEIO_URL = "https://kleioscan.com/#/mainnet/nodes";
const DATA_FILE_URL = "https://github.com/cardano-foundation/cardano-org/blob/staging/src/data/nodeDiversity.js";

function WhySection() {
  return (
    <>
      <Divider id="resilience" text={translate({ id: "nodeDiversity.divider.why", message: "Resilience" })} />
      <TitleWithText
        headingLevel={2}
        title={translate({ id: "nodeDiversity.why.title", message: "What independent nodes add" })}
        description={[
          translate({
            id: "nodeDiversity.why.intro",
            message:
              "A node is the software that keeps a copy of the chain and checks every block and transaction against the protocol rules. Stake pools also use it to produce new blocks.",
          }),
          {
            list: [
              translate({
                id: "nodeDiversity.why.failures",
                message:
                  "**Fewer shared points of failure.** When every pool runs the same software, a bug in it reaches the whole network at once. With several implementations, fewer pools depend on the same code. A bug in the software most pools run, or in a specification or library they all share, still affects the network.",
              }),
              translate({
                id: "nodeDiversity.why.specs",
                message:
                  "**Clearer specifications.** Teams that implement the same rules independently find gaps and ambiguities in the specifications and get them fixed.",
              }),
              translate({
                id: "nodeDiversity.why.teams",
                message:
                  "**More teams, languages and funding sources.** Development no longer rests on one team and one programming language.",
              }),
            ],
          },
        ]}
        headingDot={true}
      />
    </>
  );
}

function AgreeSection() {
  return (
    <>
      <Divider id="shared-rules" text={translate({ id: "nodeDiversity.divider.agree", message: "Shared rules" })} />
      <TitleWithText
        headingLevel={2}
        title={translate({ id: "nodeDiversity.agree.title", message: "How several nodes can agree" })}
        description={[
          translate({
            id: "nodeDiversity.agree.p1",
            message:
              "All implementations follow the same written rules: the Ouroboros Praos consensus protocol, the formal ledger specification, the network mini-protocols that nodes use to talk to each other, and the CDDL definitions of the binary formats.",
          }),
          translate({
            id: "nodeDiversity.agree.p2",
            message:
              "A shared [conformance suite](https://github.com/pragma-org/node-diversity-conformance) tests every implementation against the same cases, from decoding blocks to evaluating Plutus scripts. Each team uploads its own [results](https://pragma-org.github.io/node-diversity-conformance), which change with every build.",
          }),
        ]}
        headingDot={true}
      />
    </>
  );
}

function toCard(impl) {
  const links = [
    impl.repo && { label: translate({ id: "nodeDiversity.card.repo", message: "Repository" }), href: impl.repo },
    impl.website && { label: translate({ id: "nodeDiversity.card.website", message: "Website" }), href: impl.website },
  ].filter(Boolean);
  return (
    <Layer2Card
      key={impl.id}
      name={impl.name}
      meta={[impl.language, impl.team, getLicenseLabel(impl.license)].join(" · ")}
      pill={[getStageInfo(impl.stage), getOpenSourceInfo(impl.license)]}
      description={impl.description}
      logo={impl.logo}
      links={links}
      headingLevel={4}
    />
  );
}

function ImplementationsSection() {
  const { i18n } = useDocusaurusContext();
  const implementations = getNodeImplementations();
  const date = new Intl.DateTimeFormat(i18n.currentLocale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${REVIEWED_ON}T00:00:00Z`));
  const groups = [
    {
      role: "block-producer",
      title: translate({ id: "nodeDiversity.implementations.blockProducers", message: "Block-producing nodes" }),
    },
    {
      role: "relay-data",
      title: translate({ id: "nodeDiversity.implementations.relays", message: "Relays and data nodes" }),
    },
  ];

  return (
    <>
      <Divider id="implementations" text={translate({ id: "nodeDiversity.divider.implementations", message: "Implementations" })} />
      <TitleWithText
        headingLevel={2}
        title={translate({ id: "nodeDiversity.implementations.title", message: "The implementations" })}
        description={[
          translate({
            id: "nodeDiversity.implementations.intro",
            message:
              "Block-producing nodes can run a stake pool. Relays and data nodes follow the chain and pass it on, without producing blocks on public networks. The first label on each card shows the furthest stage a project has reached. It says nothing about whether the project considers itself ready for production.",
          }),
          translate({
            id: "nodeDiversity.implementations.stages",
            message:
              "**Mainnet blocks** means that Kleio has seen mainnet blocks carrying the project's CIP-0203 tag. **Testnet blocks** means blocks on preview or preprod only.",
          }),
          translate({
            id: "nodeDiversity.implementations.openSource",
            message:
              "The second label says whether a project is **open source**, meaning its code is published under a license approved by the Open Source Initiative. A public repository alone does not count. Some projects publish their code without a license or under terms that limit reuse.",
          }),
        ]}
        headingDot={true}
      />
      {groups.map((group) => (
        <React.Fragment key={group.role}>
          <SpacerBox size="small" />
          <TitleWithText variant="block" tone="primary" headingLevel={3} title={group.title} />
          <SpacerBox size="small" />
          <Grid minItemWidth="320px">
            {implementations.filter((impl) => impl.role === group.role).map(toCard)}
          </Grid>
        </React.Fragment>
      ))}
      <SpacerBox size="small" />
      <TitleWithText
        headingLevel={2}
        slightText={[
          translate(
            { id: "nodeDiversity.implementations.lastReviewed", message: "Last reviewed: {date}" },
            { date },
          ),
          translate(
            {
              id: "nodeDiversity.implementations.contribute",
              message: "Missing a node or found an outdated entry? [Suggest a change on GitHub]({url}).",
            },
            { url: DATA_FILE_URL },
          ),
        ]}
      />
    </>
  );
}

function SignalSection() {
  return (
    <>
      <Divider id="cip-0203" text={translate({ id: "nodeDiversity.divider.signal", message: "Block signals" })} />
      <TitleWithText
        headingLevel={2}
        title={translate({ id: "nodeDiversity.signal.title", message: "Which software produced this block?" })}
        description={[
          translate({
            id: "nodeDiversity.signal.p1",
            message:
              "[CIP-0203](https://github.com/cardano-foundation/CIPs/blob/master/CIP-0203/README.md) lets block producers mark their blocks with a short tag in the block header that names the node software. The tag is voluntary and set by the software itself, so counts based on it are an estimate. Nobody can prove which software produced a given block.",
          }),
          translate({
            id: "nodeDiversity.signal.p2",
            message:
              "In epoch 673, which ended on 15 December 2026, about 99 in 100 mainnet blocks came from cardano-node. Most of the rest came from Amaru, mainly through the two Cardano Foundation pools CF1 and CF2 plus a handful of community pools, and a few from Dingo through the OTG pool.",
          }),
          translate({
            id: "nodeDiversity.signal.p3",
            message:
              "The testnets show more variety. In their last full epochs in mid-December 2026, about 8 in 100 preprod blocks and about 13 in 100 preview blocks came from other implementations, mostly Amaru, Dingo and Bean.",
          }),
        ]}
        buttonLabel={translate({ id: "nodeDiversity.signal.button", message: "See the current split on Kleio" })}
        buttonLink={KLEIO_URL}
        headingDot={true}
      />
    </>
  );
}

function InvolvedSection() {
  return (
    <>
      <Divider id="get-involved" text={translate({ id: "nodeDiversity.divider.involved", message: "Get involved" })} />
      <TitleWithText
        headingLevel={2}
        title={translate({ id: "nodeDiversity.involved.title", message: "How you can help" })}
        headingDot={true}
      />
      <SpacerBox size="small" />
      <Grid fit minItemWidth="320px">
        <TitleWithText
          variant="block"
          tone="primary"
          headingLevel={3}
          title={translate({ id: "nodeDiversity.involved.spo.title", message: "For stake pool operators" })}
          description={[
            {
              list: [
                translate({
                  id: "nodeDiversity.involved.spo.testnet",
                  message: "Try an alternative node on preview or preprod first.",
                }),
                translate({
                  id: "nodeDiversity.involved.spo.relay",
                  message: "Run it as an additional relay next to cardano-node before you consider block production.",
                }),
                translate({
                  id: "nodeDiversity.involved.spo.report",
                  message: "Read each project's README for its current limits and report problems to the team.",
                }),
                translate({
                  id: "nodeDiversity.involved.spo.start",
                  message: "New to running a pool? Start with [stake pool operation](/stake-pool-operation).",
                }),
              ],
            },
          ]}
        />
        <TitleWithText
          variant="block"
          tone="primary"
          headingLevel={3}
          title={translate({ id: "nodeDiversity.involved.dev.title", message: "For developers" })}
          description={[
            {
              list: [
                translate({
                  id: "nodeDiversity.involved.dev.conformance",
                  message:
                    "Test your implementation with the [conformance suite](https://github.com/pragma-org/node-diversity-conformance) and compare the [published results](https://pragma-org.github.io/node-diversity-conformance).",
                }),
                translate({
                  id: "nodeDiversity.involved.dev.contribute",
                  message: "Contribute to one of the projects listed above.",
                }),
                translate({
                  id: "nodeDiversity.involved.dev.workshop",
                  message: "Read about the latest [node diversity workshop](https://hackmd.io/@Amaru/NodeDiversityLondon).",
                }),
                translate({
                  id: "nodeDiversity.involved.dev.funding",
                  message: "Look for funding on [grants and funding](/grants-funding).",
                }),
              ],
            },
          ]}
        />
      </Grid>
    </>
  );
}

export default function NodeDiversity() {
  return (
    <ExplainerPage
      title={translate({ id: "nodeDiversity.meta.title", message: "Cardano Node Diversity" })}
      description={translate({
        id: "nodeDiversity.meta.description",
        message:
          "Cardano runs on several independent node implementations. Why that matters, which nodes exist, and how to see which software produces mainnet blocks.",
      })}
      hero={{
        title: translate({ id: "nodeDiversity.hero.title", message: "Node Diversity" }),
        description: translate({
          id: "nodeDiversity.hero.description",
          message:
            "Cardano no longer depends on a single piece of software. Several independent teams build nodes that follow the same protocol rules.",
        }),
        bannerType: "zoomRedWhite",
      }}
      pageName="node-diversity"
      faq={getNodeDiversityFAQ()}
      cta={{
        title: translate({ id: "nodeDiversity.cta.title", message: "Run a stake pool and help secure the network." }),
        buttonLabel: translate({ id: "nodeDiversity.cta.button", message: "Stake pool operation" }),
        buttonLink: "/stake-pool-operation",
      }}
    >
      <WhySection />
      <SpacerBox size="small" />
      <AgreeSection />
      <SpacerBox size="small" />
      <ImplementationsSection />
      <SpacerBox size="small" />
      <SignalSection />
      <SpacerBox size="small" />
      <InvolvedSection />
      <SpacerBox size="small" />
    </ExplainerPage>
  );
}
