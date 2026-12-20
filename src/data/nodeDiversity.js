import { translate } from "@docusaurus/Translate";

// Cardano node implementations shown on /node-diversity.
//
// Reviewed 2026-12-04 against the CIP-0203 registry
// (github.com/cardano-foundation/CIPs/blob/master/CIP-0203/registry.json),
// Kleio (kleioscan.com/#/mainnet/nodes) and each project's README, license
// and commit history.
//
// An implementation is listed when all three hold:
// 1. It speaks the Cardano network protocol and follows the chain on at least
//    one public network (mainnet, preprod or preview). Devnet or library use
//    alone does not count.
// 2. It has a public repository or a public project page with a contact.
// 3. It was worked on in the last six months (public commits or releases, or
//    for a private repository visible activity on chain or on its project page).
// A CIP-0203 registry entry is not required. Entries that stop meeting rule 3
// are removed at the next content review.
//
// Stages, the highest one that applies wins:
//   reference       cardano-node only
//   mainnet-blocks  Kleio shows mainnet blocks with this implementation's
//                   CIP-0203 id. A project's own claim is not enough.
//   testnet-blocks  produces blocks on preview or preprod, none on mainnet
//   follower        follows mainnet or a testnet as relay or data node
//
// Order: per role cardano-node first, the rest alphabetical by name.
// `yarn test:node-diversity` checks these rules.

// Date of the last full fact check, shown as "Last reviewed".
export const REVIEWED_ON = "2026-12-04";

// Stage to pill tone. Labels come from getStageInfo().
export const STAGES = {
  reference: "info",
  "mainnet-blocks": "success",
  "testnet-blocks": "neutral",
  follower: "neutral",
};

// License kinds for code without an open source license. Labels come from getLicenseLabel().
export const LICENSE_KINDS = ["none", "source-available", "not-public"];

// OSI-approved licenses in use. An entry with `spdx` must use one of these and
// counts as open source. Code that is public under any other terms uses kind
// "source-available", so a repository link alone never reads as open source.
export const OPEN_SOURCE_SPDX = ["Apache-2.0", "MIT"];

/**
 * Translated pill label and tone for a stage.
 *
 * @param {string} stage Key of STAGES.
 * @returns {{label: string, tone: string} | null} Null for an unknown stage.
 */
export function getStageInfo(stage) {
  const labels = {
    reference: translate({ id: "nodeDiversity.stage.reference", message: "Reference node" }),
    "mainnet-blocks": translate({ id: "nodeDiversity.stage.mainnet-blocks", message: "Mainnet blocks" }),
    "testnet-blocks": translate({ id: "nodeDiversity.stage.testnet-blocks", message: "Testnet blocks" }),
    follower: translate({ id: "nodeDiversity.stage.follower", message: "Follows the chain" }),
  };
  return labels[stage] ? { label: labels[stage], tone: STAGES[stage] } : null;
}

/**
 * Display label for a license: the SPDX id as is, or the translated label of its kind.
 *
 * @param {{spdx?: string, kind?: string}} license License field of an implementation.
 * @returns {string}
 */
export function getLicenseLabel(license) {
  if (license?.spdx) return license.spdx;
  const labels = {
    none: translate({ id: "nodeDiversity.license.none", message: "No license published" }),
    "source-available": translate({ id: "nodeDiversity.license.source-available", message: "Source-available license" }),
    "not-public": translate({ id: "nodeDiversity.license.not-public", message: "Source not public" }),
  };
  return labels[license?.kind] || "";
}

/**
 * Translated pill that says whether an implementation is open source.
 *
 * @param {{spdx?: string, kind?: string}} license License field of an implementation.
 * @returns {{label: string, tone: string, dot: boolean}}
 */
export function getOpenSourceInfo(license) {
  return OPEN_SOURCE_SPDX.includes(license?.spdx)
    ? { label: translate({ id: "nodeDiversity.openSource.yes", message: "Open source" }), tone: "success", dot: false }
    : { label: translate({ id: "nodeDiversity.openSource.no", message: "Not open source" }), tone: "warning", dot: false };
}

export function getNodeImplementations() {
  return [
    {
      id: "cardano-node",
      name: "cardano-node",
      language: "Haskell",
      team: "IntersectMBO",
      license: { spdx: "Apache-2.0" },
      role: "block-producer",
      stage: "reference",
      description: translate({
        id: "nodeDiversity.data.cardano-node.description",
        message:
          "The reference implementation of the Cardano node, maintained under Intersect. Most stake pools and relays on mainnet run it today.",
      }),
      repo: "https://github.com/IntersectMBO/cardano-node",
      // Haskell logo (Thompson-Wheeler, public domain), cardano-node has no logo of its own.
      logo: "/img/node-diversity/cardano-node.svg",
    },
    {
      id: "amaru",
      name: "Amaru",
      language: "Rust",
      team: "PRAGMA",
      license: { spdx: "Apache-2.0" },
      role: "block-producer",
      stage: "mainnet-blocks",
      cip0203Id: 65,
      description: translate({
        id: "nodeDiversity.data.amaru.description",
        message:
          "A Cardano node in Rust, developed by the PRAGMA association with funding from the Cardano treasury. Its README describes the project as still in an exploratory phase.",
      }),
      repo: "https://github.com/pragma-org/amaru",
      website: "https://amaru.global",
      logo: "/img/node-diversity/amaru.svg",
    },
    {
      id: "bean",
      name: "Bean",
      language: "Java",
      team: "zw3rk",
      license: { spdx: "Apache-2.0" },
      role: "block-producer",
      stage: "mainnet-blocks",
      cip0203Id: 67,
      description: translate({
        id: "nodeDiversity.data.bean.description",
        message:
          "An experiment by zw3rk: a full node in Java, written with LLM tools from the published specifications and tested against cardano-node as a black box.",
      }),
      repo: "https://github.com/zw3rk/bean",
      website: "https://bean.zw3rk.com",
      logo: "/img/node-diversity/bean.svg",
    },
    {
      id: "dingo",
      name: "Dingo",
      language: "Go",
      team: "Blink Labs",
      license: { spdx: "Apache-2.0" },
      role: "block-producer",
      stage: "mainnet-blocks",
      cip0203Id: 69,
      description: translate({
        id: "nodeDiversity.data.dingo.description",
        message:
          "A Cardano node in Go by Blink Labs. Its README still advises against using it for block production on mainnet with real funds.",
      }),
      repo: "https://github.com/blinklabs-io/dingo",
      website: "https://docs.blinklabs.io/guides/dingo/001-dingo/",
      logo: "/img/node-diversity/dingo.png",
    },
    {
      id: "scarab",
      name: "Scarab",
      language: "Scala 3",
      team: "KD5UJC-XYZ",
      license: { spdx: "Apache-2.0" },
      role: "block-producer",
      stage: "testnet-blocks",
      cip0203Id: 73,
      description: translate({
        id: "nodeDiversity.data.scarab.description",
        message:
          "A block-producing node in Scala 3, written to be easy to read and reason about. It is a pre-release meant for testnets, devnets and following mainnet, not for production stake pools.",
      }),
      repo: "https://github.com/KD5UJC-XYZ/scarab",
      logo: "/img/node-diversity/scarab.png",
    },
    {
      id: "tonic",
      name: "Tonic",
      language: "Elixir",
      team: "Marek Mahut",
      license: { spdx: "Apache-2.0" },
      role: "block-producer",
      stage: "mainnet-blocks",
      cip0203Id: 66,
      description: translate({
        id: "nodeDiversity.data.tonic.description",
        message:
          "A pure-Elixir Cardano node running on the Erlang VM. Built with AI-assisted coding.",
      }),
      repo: "https://github.com/mmahut/tonic",
      logo: "/img/node-diversity/tonic.png",
    },
    {
      id: "tsunagi",
      name: "TSUNAGI",
      language: "Zig",
      team: "cryptoleo79",
      license: { kind: "source-available" },
      role: "block-producer",
      stage: "testnet-blocks",
      cip0203Id: 79,
      description: translate({
        id: "nodeDiversity.data.tsunagi.description",
        message:
          "An experimental block producer in Zig that forges blocks on the preview testnet. Its README marks it as preview only, not for mainnet.",
      }),
      repo: "https://github.com/cryptoleo79/tsunagi-preview",
      website: "https://www.tsunagi.tech",
      logo: "/img/node-diversity/tsunagi.svg",
    },
    {
      id: "acropolis",
      name: "Acropolis",
      language: "Rust",
      team: "Input Output",
      license: { spdx: "Apache-2.0" },
      role: "relay-data",
      stage: "follower",
      description: translate({
        id: "nodeDiversity.data.acropolis.description",
        message:
          "A modular node in Rust, built from parts that can be combined into clients, services and APIs. Today it follows the chain as a data node, the goal is a full block-producing node.",
      }),
      repo: "https://github.com/input-output-hk/acropolis",
    },
    {
      id: "gerolamo",
      name: "Gerolamo",
      language: "TypeScript",
      team: "Harmonic Labs",
      license: { kind: "none" },
      role: "relay-data",
      stage: "follower",
      description: translate({
        id: "nodeDiversity.data.gerolamo.description",
        message:
          "A lightweight node and relay in TypeScript that runs on Bun. It follows mainnet, preprod or preview. Block production is outside its scope.",
      }),
      repo: "https://github.com/HarmonicLabs/gerolamo",
      logo: "/img/node-diversity/gerolamo.svg",
    },
    {
      id: "turbo",
      name: "Turbo",
      language: "C++",
      team: "r2rationality",
      license: { spdx: "Apache-2.0" },
      role: "relay-data",
      stage: "follower",
      description: translate({
        id: "nodeDiversity.data.turbo.description",
        message:
          "A C++ implementation focused on fast synchronization and validation, for example for wallets. It follows mainnet peers and can serve the chain to other nodes.",
      }),
      repo: "https://github.com/r2rationality/turbocardano",
    },
    {
      id: "yano",
      name: "Yano",
      language: "Java",
      team: "BloxBean",
      license: { spdx: "MIT" },
      role: "relay-data",
      stage: "follower",
      description: translate({
        id: "nodeDiversity.data.yano.description",
        message:
          "A data node in Java built on the Yaci libraries. It runs as a preprod relay and as a local devnet block producer for testing. Pre-release.",
      }),
      repo: "https://github.com/bloxbean/yano",
      website: "https://getyano.dev",
      logo: "/img/node-diversity/yano.svg",
    },
  ];
}
