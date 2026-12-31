/*
 * APPS SECTION INFO
 *
 * The Cardano applications page should be a place where someone new to the ecosystem
 * can come to see what can be done - it should not be seen as a database where
 * every project is promoted.
 *
 * HOW TO ADD YOUR APP: See docs/get-involved/add-app.md
 *
 * Maintainers only: `ogIconStyle: "bare" | "tile" | "tile-dark" | "circle"` overrides how
 * the icon sits on the app's Open Graph card when the automatic choice looks wrong
 * (see scripts/lib/app-og-cards.js).
 */

import React from "react";
import { sortBy, difference } from "../utils/jsUtils";
import {
  WalletPlatformList,
  WalletFeatureList,
  WalletCustodyList,
  WalletNodeTypeList,
} from "./walletFeatures";

// Primary categories: each Showcase has exactly one. Answers: "what is this app?".
// `trackable: true` means on-chain tx count is a meaningful usage signal for that category;
// activity badges and the "Most active" section gate on this.
// `prominent: true` categories lead /apps in the Browse-by-category carousel.
// `prominent: false` categories live in the lower "Tools, Trackers & Insights"
// section: read-only utilities (analytics, explorers, education) that still
// belong on the page but shouldn't compete for attention with apps people can
// actually transact with.
export const Categories = {
  analytics: {
    label: "Analytics",
    description: "Tools that provide special insights related to Cardano.",
    color: '#6A8EAE',  // Cool Steel Blue
    trackable: false,
    prominent: false,
  },
  bridge: {
    label: "Bridge",
    description: "Projects that provide cross-chain bridge support.",
    color: '#FFC107',  // Golden Yellow
    trackable: true,
    prominent: true,
  },
  dex: {
    label: "DEX",
    description: "Decentralised exchanges allow direct peer-to-peer cryptocurrency transactions to take place online securely.",
    color: '#3D5AFE',  // Bright Blue
    trackable: true,
    prominent: true,
  },
  distribution: {
    label: "Distribution",
    description: "Platforms for distributing tokens, airdrops, and rewards to the Cardano community.",
    color: '#E07850',  // Warm Coral
    trackable: true,
    prominent: true,
  },
  ecosystem: {
    label: "Ecosystem",
    description: "Projects that map out the Cardano Ecosystem.",
    color: '#9C27B0',  // Purple
    trackable: false,
    prominent: false,
  },
  education: {
    label: "Education",
    description: "Courses, tutorials, and learning communities for Cardano.",
    color: '#FB8C00',  // Warm Orange
    trackable: false,
    prominent: false,
  },
  explorer: {
    label: "Block Explorer",
    description: "Block explorers are browsers for the Cardano blockchain. They can display the contents of individual blocks and transactions.",
    color: '#2E3B4E',  // Deep Navy Blue
    trackable: false,
    prominent: false,
  },
  game: {
    label: "Game",
    description: "Games on the Cardano blockchain.",
    color: '#008080',  // Teal
    trackable: true,
    prominent: true,
  },
  governance: {
    label: "Governance",
    description: "Governance tools.",
    color: '#673AB7',  // Deep Purple
    trackable: true,
    prominent: true,
  },
  identity: {
    label: "Identity",
    description: "Decentralized identifiers (DIDs).",
    color: '#212121',  // Solid Black
    trackable: true,
    prominent: true,
  },
  lending: {
    label: "Lending",
    description: "Projects that provide lending and borrowing of ada.",
    color: '#9E1C1C',  // Deep Red
    trackable: true,
    prominent: true,
  },
  marketplace: {
    label: "Marketplace",
    description: "Platforms where you buy, sell, or trade assets and services, including NFTs, tokenized real-world assets, storage and compute, and prediction outcomes.",
    color: '#E53935',  // Bright Red
    trackable: true,
    prominent: true,
  },
  minting: {
    label: "Minting",
    description: "Minting Tool.",
    color: '#42A5F5',  // Light Blue
    trackable: true,
    prominent: true,
  },
  notary: {
    label: "Notary",
    description: "Tools that provide proof of existence or timestamp files on the Cardano blockchain.",
    color: '#5D4037',  // Warm Brown
    trackable: true,
    prominent: true,
  },
  pooltool: {
    label: "Pool Tool",
    description: "Pool tools provide delegates with the necessary tools to find a good pool.",
    color: '#6C6FFF',  // Soft Blue
    trackable: false,
    prominent: false,
  },
  wallet: {
    label: "Wallet",
    description: "Cardano wallets store the public and/or private keys to access and manage your funds.",
    color: '#7BC8A6',  // Soft Green
    trackable: false,
    prominent: true,
  },
  other: {
    label: "Other",
    description: "Apps that don't fit a primary category yet. Thin segments grouped together until they have enough peers to warrant their own category.",
    color: '#607D8B',  // Blue Grey
    trackable: false,
    prominent: false,
  },
};

// Additive properties: zero or more per Showcase. Answers: "what does this app also offer?".
// Properties never act as primary classification.
export const Properties = {
  mobile: {
    label: "Mobile",
    description: "Great mobile experience (native app, not a responsive site).",
    color: '#3e09deff',  // Dark blue
  },
  nft: {
    label: "NFT",
    description: "App that supports or uses NFTs (not image-based NFT collections).",
    color: '#B8860B',  // Dark Gold
  },
  opensource: {
    label: "Open-Source",
    description: "Open-source code is available and can be inspected, forked, or contributed to.",
    color: '#8C2F00',  // Dark Orange-Red
  },
  drepdelegation: {
    label: "DRep Delegation",
    description: "You can delegate your voting power to a DRep directly in this app.",
    color: '#0B6E4F',  // Dark Green
  },
  pooldelegation: {
    label: "Pool Delegation",
    description: "You can delegate your ada to a stake pool directly in this app.",
    color: '#1B4F9C',  // Dark Blue
  },
};

// Backwards-compat union for components that look up tag metadata by name without
// caring which axis (category vs property) it belongs to.
export const Tags = { ...Categories, ...Properties };

export const CategoryList = Object.keys(Categories);
export const PropertyList = Object.keys(Properties);

// Add your project to (THE END OF) this list.
// Leave maintainerPick: false, that flag is set by maintainers via the Maintainer picks process.
// See docs/get-involved/maintainer-picks.md for the proposal workflow.
//
// ICON FIELD (optional):
// - Add an 'icon' field to display a logo/icon in some app cards (e.g., DEX grid)
// - Icons should be stored in /static/img/app-icons/ and referenced as string URLs
// - If no icon is provided, components will show the first letter as a fallback badge
// - Example: icon: "/img/app-icons/minswap.svg"
//
// STATS LABEL FIELD (optional):
// - Add a 'statsLabel' field to explicitly map your app to transaction statistics
// - Must match a 'label' in /src/data/tx-stats.json exactly
// - If not provided, the system will try to match using the normalized app title
// - Example: statsLabel: "minswap"
//
// SCREENSHOTS:
// - Format: WebP, 2048×1440 source (rendered 1024×720 @ 2x), quality 80, ≤500 KB
// - Convert with: cwebp -q 80 -m 6 in.png -o out.webp
// - Naming: primary uses the slug (e.g. "example.webp"); extras add a kebab suffix
//   describing the view (e.g. "example-analytics.webp", "example-qrcodes.webp")
// - For multi-screenshot detail pages, list extras via `extraPreviews: [...]`
//
// EXAMPLE APP ENTRY:
// {
//   title: "Example Dex",
//   description: "A decentralized exchange on Cardano.",
//   preview: require("./app-screenshots/example.webp"),
//   extraPreviews: [
//     require("./app-screenshots/example-analytics.webp"),
//   ],
//   icon: "/img/app-icons/example.svg",  // Optional - for logo display
//   statsLabel: "example",  // Optional - for transaction data mapping see https://cardano.org/docs/get-involved/tx-rankings/
//   website: "https://example.com",
//   source: "https://github.com/example/repo",  // or null if closed source
//   category: "dex",                  // exactly one, see Categories above
//   properties: ["opensource"],       // zero or more, see Properties above
//   maintainerPick: false,
// }
export const Showcases = [
  {
    title: "Open DJED",
    description:
      "Mint and burn DJED, Cardano's overcollateralized stablecoin, on an open-source platform. Transparent alternative to DJED.xyz built by Artifi Labs.",
    tagline: "Open-source DJED stablecoin minting platform",
    preview: require("./app-screenshots/open-djed.webp"),
    extraPreviews: [
      require("./app-screenshots/open-djed-analytics.webp"),
      require("./app-screenshots/open-djed-simulator.webp"),
    ],
    icon: "/img/app-icons/djed.png",
    website: "https://djed.artifi.finance/",
    source: "https://github.com/artifi-labs/open-djed",
    category: "other",
    properties: ["opensource"],
    maintainerPick: false,
  },
  {
    title: "Cardano Wall",
    description:
      "Demonstrates use cases for Cardano transaction metadata. Sign messages, anchor files as proof of existence, and verify them on-chain.",
    tagline: "Sign messages and create proof of existence",
    preview: require("./app-screenshots/cardano-wall.webp"),
    extraPreviews: [
      require("./app-screenshots/cardano-wall-verify.webp"),
    ],
    icon: "/img/app-icons/cardano-wall.jpg",
    website: "https://cardanowall.com",
    source: null,
    category: "notary",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "NMKR",
    description:
      "NFT minting, fiat and crypto sales, token launches, and secondary markets: a full launchpad stack delivered through a single API.",
    tagline: "NFT minting platform with fiat and crypto checkout",
    preview: require("./app-screenshots/nmkr.webp"),
    icon: "/img/app-icons/nmkr.png",
    website: "https://www.nmkr.io/",
    source: null,
    category: "minting",
    properties: ["nft"],
    maintainerPick: true,
    x: "nmkr_io",
    spotlight: {
      url: "https://developers.cardano.org/blog/2021-07-26-july/",
      title: "Cardano Developer Spotlight: July 2021",
      date: "2021-07-26",
    },
  },
  {
    title: "AdaStat",
    description:
      "Cardano explorer with deep statistics and insights covering blocks, transactions, addresses, stake pools, and protocol parameters.",
    tagline: "Detailed Cardano explorer with stats and insights",
    preview: require("./app-screenshots/adastat.webp"),
    extraPreviews: [
      require("./app-screenshots/adastat-blocks.webp"),
      require("./app-screenshots/adastat-block.webp"),
    ],
    icon: "/img/app-icons/adastat.png",
    website: "https://adastat.net",
    source: null,
    category: "explorer",
    properties: [],
    maintainerPick: true,
  },
  {
    title: "Cardano Explorer Index",
    description:
      "Community-curated index of Cardano block explorers, pool tools, and analytics dashboards built and maintained by the community.",
    tagline: "Community index of Cardano explorers",
    website: "https://explorer.cardano.org",
    source: "https://github.com/cardano-foundation/cf-explorer-landing",
    category: "explorer",
    properties: ["opensource"],
    maintainerPick: false,
  },
  {
    title: "CExplorer",
    description:
      "Independent Cardano explorer with all-in-one dashboards covering blocks, transactions, stake pools, governance, and asset statistics.",
    tagline: "Independent Cardano explorer with dashboards",
    preview: require("./app-screenshots/cexplorer.webp"),
    extraPreviews: [
      require("./app-screenshots/cexplorer-price.webp"),
      require("./app-screenshots/cexplorer-epoch.webp"),
    ],
    icon: "/img/app-icons/cexplorer.png",
    website: "https://cexplorer.io/",
    source: null,
    category: "explorer",
    properties: ["pooldelegation"],
    maintainerPick: false,
  },
  {
    title: "Cardanoscan",
    description:
      "Cardano explorer for transactions, tokens, stake pools, and governance, with protocol parameter history, a live mempool view, and a DeFi trading terminal.",
    tagline: "Explorer for transactions, pools, governance, and DeFi",
    preview: require("./app-screenshots/cardanoscan.webp"),
    extraPreviews: [
      require("./app-screenshots/cardanoscan-protocol-parameters.webp"),
      require("./app-screenshots/cardanoscan-stake-pools.webp"),
      require("./app-screenshots/cardanoscan-mempool.webp"),
      require("./app-screenshots/cardanoscan-trading-terminal.webp"),
    ],
    icon: "/img/app-icons/cardano-scan.jpg",
    website: "https://cardanoscan.io/",
    source: null,
    category: "explorer",
    properties: ["pooldelegation", "drepdelegation"],
    maintainerPick: false,
    x: "cardanoscanio",
    spotlight: {
      url: "https://developers.cardano.org/blog/2022-08-11-august/",
      title: "Cardano Developer Spotlight: August 2022",
      date: "2022-08-11",
    },
  },
  {
    title: "Pool PM",
    description:
      "Cardano block explorer that visualizes transactions as interactive UTXO graphs, making asset flows and stake operations easy to follow.",
    tagline: "Block explorer with visual transaction graphs",
    preview: require("./app-screenshots/pool-pm.webp"),
    extraPreviews: [
      require("./app-screenshots/pool-pm-transaction.webp"),
    ],
    icon: "/img/app-icons/pool-pm.png",
    website: "https://pool.pm",
    source: null,
    category: "explorer",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "PoolTool",
    description:
      "Feature-rich, unbiased Cardano pool tool with delegation analytics, missed-block detection, and a companion native mobile app.",
    tagline: "Feature-rich pool tool with companion native app",
    preview: require("./app-screenshots/pooltool.webp"),
    extraPreviews: [
      require("./app-screenshots/pooltool-pools.webp"),
      require("./app-screenshots/pooltool-blocks.webp"),
    ],
    icon: "/img/app-icons/pooltool.png",
    website: "https://pooltool.io",
    source: null,
    category: "pooltool",
    properties: [],
    maintainerPick: true,
  },
  {
    title: "AdaLite",
    description:
      "AdaLite was developed by vacuumlabs, they were also responsible for the Cardano Ledger app and won the crypto puzzle at the IOHK Summit 2019.",
    tagline: "Lightweight in-browser Cardano wallet",
    icon: "/img/app-icons/adalite.jpg",
    website: "https://adalite.io",
    source: null,
    category: "wallet",
    properties: [],
    maintainerPick: false,
    walletFeatures: {
      platforms: ["web"],
      custody: "non-custodial",
      features: ["staking", "hardware-wallet", "multi-account"],
      type: "light",
    },
  },
  {
    title: "Atomic Wallet",
    description:
      "Multi-cryptocurrency wallet that supports Cardano. During the integration they contributed code to the Cardano Rust library.",
    tagline: "Multi-cryptocurrency wallet with Cardano support",
    icon: "/img/app-icons/atomic.jpg",
    website: "https://atomicwallet.io",
    source: null,
    category: "wallet",
    properties: [],
    maintainerPick: false,
    walletFeatures: {
      platforms: ["ios", "android", "desktop"],
      custody: "non-custodial",
      features: ["staking", "multi-asset"],
      type: "light",
    },
  },
  {
    title: "Daedalus",
    description:
      "Full-node Cardano wallet developed by IOG, one of the three organizations that launched Cardano. Validates the chain locally rather than trusting third parties.",
    tagline: "Full-node Cardano wallet by IOG",
    icon: "/img/app-icons/daedalus.svg",
    website: "https://daedaluswallet.io",
    source: "https://github.com/input-output-hk/daedalus",
    category: "wallet",
    properties: ["opensource"],
    maintainerPick: false,
    walletFeatures: {
      platforms: ["desktop"],
      custody: "non-custodial",
      features: ["staking", "multi-account"],
      type: "full-node",
    },
  },
  {
    title: "Cardano Updates",
    description:
      "Tracks Cardano development progress in real time, surfacing pull-request activity and release status without needing to dig through GitHub.",
    tagline: "Cardano development tracker without GitHub digging",
    preview: require("./app-screenshots/cardano-updates.webp"),
    extraPreviews: [
      require("./app-screenshots/cardano-updates-reports.webp"),
    ],
    icon: "/img/app-icons/cardano-updates.jpg",
    website: "https://cardanoupdates.com",
    source: null,
    category: "analytics",
    properties: [],
    maintainerPick: true,
  },
  {
    title: "Pool Stats",
    description: "Cardano stake-pool monitoring with heat-map visualizations of performance, saturation, and rewards across the entire pool universe.",
    tagline: "Pool tool with heat-map visualizations",
    preview: require("./app-screenshots/pool-stats.webp"),
    extraPreviews: [
      require("./app-screenshots/pool-stats-cardano-network.webp"),
      require("./app-screenshots/pool-stats-exchange-rates.webp"),
    ],
    icon: "/img/app-icons/pool-stats.png",
    website: "https://poolstats.io",
    source: null,
    category: "pooltool",
    properties: ["pooldelegation"],
    maintainerPick: false,
  },
  {
    title: "NOWPayments",
    description:
      "Payment gateway that lets merchants and creators accept ada and other cryptocurrencies for sales, subscriptions, and donations.",
    tagline: "Payment gateway for ada payments and donations",
    preview: require("./app-screenshots/nowpayments.webp"),
    icon: "/img/app-icons/nowpayments.png",
    website: "https://nowpayments.io",
    source: null,
    category: "other",
    properties: [],
    maintainerPick: false,
    x: "NOWPayments_io",
  },
  {
    title: "Gimbalabs",
    description:
      "Collaborative community and space where dApps and open-source tools are developed in the Playground project-based learning experience on Cardano.",
    tagline: "Project-based learning community for Cardano dApps",
    preview: require("./app-screenshots/gimbalabs.webp"),
    icon: "/img/app-icons/gimbalabs.jpg",
    website: "https://gimbalabs.com",
    source: "https://gitlab.com/gimbalabs",
    category: "education",
    properties: ["opensource"],
    maintainerPick: true,
    x: "gimbalabs",
    spotlight: {
      url: "https://developers.cardano.org/blog/2023-01-02-january/",
      title: "Cardano Developer Spotlight: January 2023",
      date: "2023-01-02",
    },
  },
  {
    title: "Eternl",
    description:
      "Feature-rich Cardano light wallet for browser and mobile. Favored by experienced users for power features the community has requested most.",
    tagline: "Power-user wallet for browser and mobile",
    preview: require("./app-screenshots/eternl.webp"),
    extraPreviews: [
      require("./app-screenshots/eternl-staking.webp"),
      require("./app-screenshots/eternl-governance.webp"),
    ],
    icon: "/img/app-icons/eternl.jpg",
    website: "https://eternl.io",
    source: null,
    category: "wallet",
    properties: ["nft"],
    maintainerPick: true,
    walletFeatures: {
      platforms: ["ios", "android", "browser"],
      custody: "non-custodial",
      features: ["staking", "nft", "dapp-connector", "multi-asset", "hardware-wallet", "multi-account", "governance", "qr-claim"],
      type: "light",
    },
  },
  {
    title: "cardano-tools.io",
    description:
      "Open-source toolkit for ada holders: send ada or tokens as a gift link, check a staking setup, follow governance votes, export rewards for taxes and mint tokens.",
    tagline: "Gift links, staking check, rewards report, minting",
    preview: require("./app-screenshots/cardano-tools-io.webp"),
    extraPreviews: [
      require("./app-screenshots/cardano-tools-io-governance.webp"),
      require("./app-screenshots/cardano-tools-io-rewards-report.webp"),
      require("./app-screenshots/cardano-tools-io-mint.webp"),
    ],
    icon: "/img/app-icons/cardano-tools-io.png",
    website: "https://cardano-tools.io",
    source: "https://github.com/wutzebaer/cardano-tools2",
    category: "minting",
    properties: ["nft", "opensource", "drepdelegation", "pooldelegation"],
    maintainerPick: false,
    x: "wutzebaer1",
  },
  {
    title: "Typhon",
    description:
      "Light wallet from the creators of cardanoscan.io. It comes with features like NFT gallery, transaction metadata, vote registration, among other features.",
    tagline: "Light wallet with NFT gallery and metadata tools",
    icon: "/img/app-icons/typhon.jpg",
    website: "https://typhonwallet.io",
    source: null,
    category: "wallet",
    properties: ["nft"],
    maintainerPick: true,
    walletFeatures: {
      platforms: ["browser"],
      custody: "non-custodial",
      features: ["staking", "nft", "dapp-connector", "multi-asset", "hardware-wallet", "multi-account", "governance"],
      type: "light",
    },
  },
  {
    title: "MuesliSwap",
    description:
      "Order-book DEX with limit orders and matching running natively on Cardano, also operating on Smart Bitcoin Cash for cross-chain orders.",
    tagline: "Order-book DEX on Cardano",
    preview: require("./app-screenshots/muesliswap.webp"),
    extraPreviews: [
      require("./app-screenshots/muesliswap-markets.webp"),
    ],
    icon: "/img/app-icons/muesliswap.webp",
    statsLabel: "muesliswap",
    website: "https://muesliswap.com/",
    source: null,
    category: "dex",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "SundaeSwap",
    description:
      "Native, scalable Cardano AMM DEX with automated liquidity provision, yield farming, and an order-book overlay built on Plutus.",
    tagline: "Native scalable AMM DEX on Cardano",
    preview: require("./app-screenshots/sundaeswap.webp"),
    extraPreviews: [
      require("./app-screenshots/sundaeswap-pools.webp"),
      require("./app-screenshots/sundaeswap-portfolio.webp"),
    ],
    icon: "/img/app-icons/sundaeswap.jpg",
    website: "https://app.sundae.fi",
    source: null,
    category: "dex",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "DripDropz",
    description:
      "We provide token dispensing services to the Cardano community. An intuitive platform that offers projects a comprehensive selection of distribution parameters.",
    tagline: "Token dispensing and airdrop platform",
    preview: require("./app-screenshots/dripdropz.webp"),
    extraPreviews: [
      require("./app-screenshots/dripdropz-governance-vote.webp"),
      require("./app-screenshots/dripdropz-explore-projects.webp"),
    ],
    icon: "/img/app-icons/dripdropz.jpg",
    website: "https://dripdropz.io",
    source: null,
    category: "distribution",
    properties: [],
    maintainerPick: true,
  },
  {
    title: "Minswap",
    description:
      "Multi-pool decentralized exchange on Cardano with deep liquidity, yield farming, and one of the highest-volume venues for native token swaps.",
    tagline: "Multi-pool decentralized exchange on Cardano",
    preview: require("./app-screenshots/minswap.webp"),
    extraPreviews: [
      require("./app-screenshots/minswap-trade.webp"),
      require("./app-screenshots/minswap-chart.webp"),
    ],
    icon: "/img/app-icons/minswap.svg",
    statsLabel: "minswap",
    website: "https://minswap.org",
    source: null,
    category: "dex",
    properties: [],
    maintainerPick: true,
    x: "MinswapDEX",
    spotlight: {
      url: "https://developers.cardano.org/blog/2022-04-27-april/",
      title: "Cardano Developer Spotlight: April 2022",
      date: "2022-04-27",
    },
  },
  {
    title: "GameChanger Wallet",
    description: "Non-custodial Cardano meta-wallet with multisig, QR, hardware and extension wallet support. NFT minter, GCScript DSL IDE; connects to devices and DApps via links, QR and NFC.",
    tagline: "Web wallet with DApp and device connectivity and a dev IDE",
    preview: require("./app-screenshots/gcw-2.webp"),
    extraPreviews: [
      require("./app-screenshots/gcw-1.webp"),
      require("./app-screenshots/gcw-3.webp"),
      require("./app-screenshots/gcw-4.webp"),
      require("./app-screenshots/gcw-5.webp"),
      require("./app-screenshots/gcw-6.webp"),
    ],
    icon: "/img/app-icons/gcw.png",
    website: "https://gamechanger.finance",
    source: null,
    category: "wallet",
    properties: [
      "nft",
      "drepdelegation",
    ],
    maintainerPick: false,
    x: "GameChangerOk",
    walletFeatures: {
      platforms: [
        "web",
      ],
      custody: "non-custodial",
      features: [
        "staking",
        "governance",
        "nft",
        "multi-asset",
        "hardware-wallet",
        "multi-account",
        "dapp-connector",
      ],
      type: "light",
    },
  },
  {
    title: "GeroWallet",
    description:
      "Open-source, non-custodial wallet for Cardano and Midnight. Stake, delegate to a DRep, hold NFTs, swap through a built-in aggregator, and generate DUST in-wallet.",
    tagline: "Open-source wallet for Cardano and Midnight",
    preview: require("./app-screenshots/gerowallet.webp"),
    extraPreviews: [
      require("./app-screenshots/gerowallet-midnight.webp"),
      require("./app-screenshots/gerowallet-governance.webp"),
      require("./app-screenshots/gerowallet-staking.webp"),
    ],
    icon: "/img/app-icons/gero.jpg",
    website: "https://gerowallet.io",
    source: "https://github.com/Gero-Labs/gerowallet",
    category: "wallet",
    properties: ["opensource", "nft", "drepdelegation"],
    maintainerPick: false,
    x: "gerowallet",
    walletFeatures: {
      platforms: ["browser"],
      custody: "non-custodial",
      features: ["staking", "governance", "nft", "multi-asset", "dapp-connector", "hardware-wallet", "multi-account", "dex", "easy-setup"],
      type: "light",
    },
  },
  {
    title: "Built on Cardano",
    description:
      "Discovery directory for projects, dApps, and developer tools on Cardano. Browse by category, find similar projects, and navigate the ecosystem easily.",
    tagline: "Discover projects and developer tools on Cardano",
    preview: require("./app-screenshots/built-on-cardano.webp"),
    extraPreviews: [
      require("./app-screenshots/built-on-cardano-ecosystem.webp"),
      require("./app-screenshots/built-on-cardano-stakepools.webp"),
    ],
    icon: "/img/app-icons/built-on-cardano.jpg",
    website: "https://builtoncardano.com",
    source: null,
    category: "ecosystem",
    properties: [],
    maintainerPick: false,
    x: "gerowallet",
  },
  {
    title: "CardanoCube",
    description:
      "Curated directory of 650+ projects building on Cardano, organized by category with filters for DeFi, NFTs, governance, infrastructure, and more.",
    tagline: "Directory of 650+ projects building on Cardano",
    preview: require("./app-screenshots/cardanocube.webp"),
    extraPreviews: [
      require("./app-screenshots/cardanocube-map.webp"),
      require("./app-screenshots/cardanocube-popular.webp"),
    ],
    icon: "/img/app-icons/cardanocube.png",
    website: "https://www.cardanocube.com/",
    source: null,
    category: "ecosystem",
    properties: [],
    maintainerPick: true,
    x: "CardanoCube",
  },
  {
    title: "WingRiders",
    description:
      "Native AMM DEX on Cardano focused on fast settlement and predictable fees, with stableswap pools and an integrated yield-farming layer.",
    tagline: "Native AMM DEX on Cardano",
    preview: require("./app-screenshots/wingriders.webp"),
    extraPreviews: [
      require("./app-screenshots/wingriders-pools.webp"),
    ],
    icon: "/img/app-icons/wingriders.png",
    statsLabel: "wingriders",
    website: "https://www.wingriders.com",
    source: null,
    category: "dex",
    properties: [],
    maintainerPick: false,
    x: "wingriderscom",
  },
  {
    title: "Catalyst Explorer",
    description:
      "Explore Project Catalyst proposals, funds, reviews and voting outcomes with search, fund charts and side-by-side proposal comparisons.",
    tagline: "Research proposals, funds, votes and outcomes",
    preview: require("./app-screenshots/catalyst-explorer.webp"),
    icon: "/img/app-icons/catalyst-explorer.svg",
    website: "https://www.catalystexplorer.com",
    source: "https://github.com/lidonation/catalystexplorer",
    category: "governance",
    properties: ["opensource"],
    maintainerPick: false,
    x: "LidoNation",
  },
  {
    title: "eUTxO",
    description:
      "Visual Cardano blockchain explorer that maps transactions, datums, and assets across the eUTXO model into interactive graphs.",
    tagline: "Visual blockchain explorer for Cardano",
    icon: "/img/app-icons/eutxo.png",
    website: "https://eutxo.org",
    source: null,
    category: "explorer",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "Vibrant",
    description:
      "Community integration tool for stake-pool operators and NFT projects to verify delegators and holders, run polls, and manage whitelists via Discord.",
    tagline: "Discord verification for stake pools and NFT teams",
    preview: require("./app-screenshots/vibrant.webp"),
    icon: "/img/app-icons/vibrant.png",
    website: "https://www.vibrantnet.io",
    source: "https://github.com/nilscodes/hazelnet",
    category: "other",
    properties: ["nft", "opensource"],
    maintainerPick: false,
    x: "VibrantNet_io",
  },
  {
    title: "Book.io",
    description:
      "NFT marketplace where readers buy, read, and resell eBooks and audiobooks. Each title is an asset with verifiable provenance and resale rights.",
    tagline: "NFT marketplace for eBooks and audiobooks",
    preview: require("./app-screenshots/book-io.webp"),
    extraPreviews: [
      require("./app-screenshots/book-io-detail.webp"),
    ],
    icon: "/img/app-icons/book-io.jpg",
    website: "https://book.io",
    source: null,
    category: "marketplace",
    properties: ["nft"],
    maintainerPick: false,
  },
  {
    title: "NuFi Wallet",
    description:
      "Non-custodial multi-chain wallet supporting Cardano alongside other major networks, with an in-app DEX for swaps without leaving the wallet.",
    tagline: "Non-custodial multi-chain wallet with built-in DEX",
    icon: "/img/app-icons/nufi.png",
    website: "https://nu.fi",
    source: null,
    category: "wallet",
    properties: ["nft"],
    maintainerPick: false,
    walletFeatures: {
      platforms: ["browser"],
      custody: "non-custodial",
      features: ["staking", "nft", "dapp-connector", "multi-asset", "dex", "hardware-wallet"],
      type: "light",
    },
  },
  {
    title: "CNFTLab Party",
    description:
      "CNFT minting platform with policy ID management, on-chain royalty configuration, and bulk minting workflows ready in minutes.",
    tagline: "CNFT minting with policy and royalty controls",
    preview: require("./app-screenshots/cnftlab-party.webp"),
    icon: "/img/app-icons/cnftlab-party.png",
    website: "https://www.cnftlab.party/",
    source: null,
    category: "minting",
    properties: ["nft"],
    maintainerPick: false,
    x: "nufiwallet",
  },
  {
    title: "Dune",
    description: "Dune is a powerful tool for blockchain research, providing instant on-chain data analysis and community-driven dashboards for the Cardano ecosystem.",
    tagline: "On-chain data analysis with community dashboards",
    icon: "/img/app-icons/dune.svg",
    website: "https://dune.com/browse/dashboards?q=cardano",
    source: null,
    category: "analytics",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "Chainport",
    description:
      "Audited blockchain bridge connecting EVM chains to Cardano with a single-click experience, smart-contract attestations, and ported asset tracking.",
    tagline: "Bridge between EVM chains and Cardano",
    icon: "/img/app-icons/chainport.svg",
    website: "https://www.chainport.io/",
    source: null,
    category: "bridge",
    properties: [],
    maintainerPick: false,
    x: "chain_port",
  },
  {
    title: "Cardano Studio",
    description:
      "Mint NFTs on Cardano fully in your browser. Keys, metadata, and policy IDs stay on your device. No third party touches the minting flow.",
    tagline: "Self-custody NFT minting in your browser",
    preview: require("./app-screenshots/cardano-studio.webp"),
    icon: "/img/app-icons/cardano-studio.jpg",
    website: "https://cardano-studio.app",
    source: null,
    category: "minting",
    properties: ["nft"],
    maintainerPick: false,
    x: "cardano_studio",
  },
  {
    title: "Finitum Bridge",
    description:
      "Cross-chain bridge for moving supported tokens between Cardano and BSC. Wraps assets on the destination chain with custodian-backed reserves.",
    tagline: "Cross-chain bridge between Cardano and BSC",
    preview: require("./app-screenshots/finitum-bridge.webp"),
    icon: "/img/app-icons/finitum-bridge.png",
    website: "https://finitum.io/bridge",
    source: null,
    category: "bridge",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "BALANCE Analytics",
    description:
      "Graphical, configurable analytics dashboards specialising in Cardano PoS decentralization metrics, stake distribution, and network health signals.",
    tagline: "Decentralization metrics dashboards for Cardano",
    preview: require("./app-screenshots/balance-analytics.webp"),
    icon: "/img/app-icons/balance-analytics.svg",
    website: "https://www.balanceanalytics.io/",
    source: null,
    category: "analytics",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "adahandle",
    description:
      "Standardized NFT that maps a Cardano wallet address to a human-readable handle. Used by wallets and dApps as the network's de facto naming layer.",
    tagline: "Human-readable Cardano addresses as NFTs",
    preview: require("./app-screenshots/adahandle.webp"),
    icon: "/img/app-icons/adahandle.jpg",
    website: "https://handle.me/",
    source: null,
    category: "identity",
    properties: ["nft"],
    maintainerPick: false,
  },
  {
    title: "Lace",
    description:
      "Light wallet platform from IOG, audited by an independent reviewer. Lace lets you manage your digital assets and connect to Web3 dApps on Cardano.",
    tagline: "Light wallet from IOG with Web3 integrations",
    icon: "/img/app-icons/lace.jpg",
    website: "https://www.lace.io/",
    source: "https://github.com/input-output-hk/lace",
    category: "wallet",
    properties: ["nft", "opensource"],
    maintainerPick: true,
    walletFeatures: {
      platforms: ["ios", "android", "browser"],
      custody: "non-custodial",
      features: ["staking", "nft", "dapp-connector", "multi-asset", "dex", "hardware-wallet", "governance"],
      type: "light",
    },
  },
  {
    title: "Continuity Token",
    description:
      "Provides secure, long-term cold-storage backups of Cardano NFT media so collections survive even if the original IPFS or Arweave host disappears.",
    tagline: "Cold-storage backups of Cardano NFT media",
    preview: require("./app-screenshots/continuity-token.webp"),
    icon: "/img/app-icons/continuity-token.svg",
    website: "https://continuity.to/",
    source: null,
    category: "notary",
    properties: ["nft"],
    maintainerPick: false,
    x: "continuity_to",
  },
  {
    title: "VESPR",
    description:
      "Non-custodial Cardano wallet for iOS, Android and Chromium browsers. Built for newcomers with simple onboarding, friendly defaults, and security that keeps private keys on-device.",
    tagline: "Beginner-friendly mobile and browser wallet",
    preview: require("./app-screenshots/vespr.webp"),
    extraPreviews: [
      require("./app-screenshots/vespr-nfts.webp"),
      require("./app-screenshots/vespr-swap.webp"),
    ],
    icon: "/img/app-icons/vespr.jpg",
    statsLabel: "vespr",
    website: "https://vespr.xyz",
    source: null,
    category: "wallet",
    properties: ["nft"],
    maintainerPick: true,
    spotlight: {
      url: "https://developers.cardano.org/blog/2024-01-22-january/",
      title: "Cardano Developer Spotlight: January 2024",
      date: "2024-01-22",
    },
    walletFeatures: {
      platforms: ["ios", "android", "browser"],
      custody: "non-custodial",
      features: ["staking", "nft", "dapp-connector", "multi-asset", "hardware-wallet", "dex", "governance", "qr-claim", "easy-setup"],
      type: "light",
    },
  },
  {
    title: "DexHunter",
    description:
      "Cardano DEX aggregator that routes trades across all major venues for competitive pricing, with real-time alerts and a unified interface.",
    tagline: "Cardano DEX aggregator with real-time alerts",
    preview: require("./app-screenshots/dexhunter.webp"),
    extraPreviews: [
      require("./app-screenshots/dexhunter-trending.webp"),
    ],
    icon: "/img/app-icons/dexhunter.svg",
    statsLabel: "dexhunter",
    website: "https://www.dexhunter.io/",
    source: null,
    category: "dex",
    properties: [],
    maintainerPick: false,
    x: "dexhunterio",
    spotlight: {
      url: "https://developers.cardano.org/blog/2024-12-09-december/",
      title: "Cardano Developer Spotlight: December 2024",
      date: "2024-12-09",
    },
  },
  {
    title: "Liqwid",
    description:
      "Non-custodial pooled lending protocol on Cardano with liquid staking, supporting multiple supplied assets and qToken collateral receipts.",
    tagline: "Non-custodial lending with liquid staking",
    preview: require("./app-screenshots/liqwid.webp"),
    extraPreviews: [
      require("./app-screenshots/liqwid-loans.webp"),
      require("./app-screenshots/liqwid-swap.webp"),
    ],
    icon: "/img/app-icons/liqwid.png",
    statsLabel: "liqwid-finance",
    website: "https://app.liqwid.finance",
    source: "https://github.com/liqwid-labs",
    category: "lending",
    properties: ["opensource"],
    maintainerPick: true,
    x: "liqwidfinance",
  },
  {
    title: "Cardano Academy",
    description:
      "Online courses on blockchain fundamentals, consensus algorithms, transaction models, scaling, and Cardano governance, staking, and dApp development.",
    tagline: "Online courses on Cardano and blockchain basics",
    preview: require("./app-screenshots/cardano-academy.webp"),
    extraPreviews: [
      require("./app-screenshots/cardano-academy-dashboard.webp"),
      require("./app-screenshots/cardano-academy-course.webp"),
    ],
    icon: "/img/brand-assets/cardano-starburst-blue.svg",
    website: "https://cardanofoundation.org/en/academy",
    source: null,
    category: "education",
    properties: [],
    maintainerPick: true,
  },
  {
    title: "Cardano Governance Tool",
    description:
      "A collection of tools to delegate voting power, become a DRep, become a direct voter, browse or proposa a governance actions on Cardano blockchain.",
    tagline: "Delegate, register as DRep, and vote on proposals",
    preview: require("./app-screenshots/cardano-governance-tool.webp"),
    extraPreviews: [
      require("./app-screenshots/cardano-governance-tool-live-voting.webp"),
    ],
    icon: "/img/app-icons/govtools.svg",
    website: "https://gov.tools",
    source: null,
    category: "governance",
    properties: ["drepdelegation"],
    maintainerPick: false,
  },
  {
    title: "Treasury Donation",
    description:
      "Connect a CIP-30 wallet and donate ada directly to the Cardano treasury in a single, non-custodial transaction. Hosted on cardano.org.",
    tagline: "Donate ada to the Cardano treasury",
    website: "https://cardano.org/governance/treasury#donate",
    source: null,
    category: "governance",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "Cardano GovScope",
    description:
      "Cardano governance dashboard with donut charts and tables that visualize vote distribution, DRep concentration, and governance action outcomes.",
    tagline: "Vote distribution and DRep insights dashboard",
    preview: require("./app-screenshots/cardano-govscope.webp"),
    icon: "/img/app-icons/changwatch.png",
    website: "https://cardanogovscope.com/",
    source: null,
    category: "governance",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "Medusa Wallet",
    description:
      "A lightweight Cardano wallet focused on privacy and user protection, enabling easy and secure access to funds even in untrusted or compromised environments. ",
    tagline: "Privacy-focused lightweight Cardano wallet",
    icon: "/img/app-icons/medusa.jpg",
    website: "https://adawallet.io",
    source: null,
    category: "wallet",
    properties: [],
    maintainerPick: false,
    walletFeatures: {
      platforms: ["web"],
      custody: "non-custodial",
      features: ["staking"],
      type: "light",
    },
  },
  {
    title: "Dano Finance",
    description:
      "All-in-one DeFi platform on Cardano combining lending, borrowing, and trading with cross-pool collateral and unified interest rate markets.",
    tagline: "DeFi platform for lending, borrowing, and trading",
    preview: require("./app-screenshots/dano-finance.webp"),
    extraPreviews: [
      require("./app-screenshots/dano-finance-leverage.webp"),
      require("./app-screenshots/dano-finance-pools.webp"),
    ],
    icon: "/img/app-icons/dano-finance.png",
    statsLabel: "dano-finance",
    website: "https://dano.finance/",
    source: null,
    category: "lending",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "Multisig Wallet",
    description:
      "Secure team treasury management and governance participation on Cardano using native multi-signature scripts and an approval workflow UI.",
    tagline: "Multi-signature treasury and governance for teams",
    icon: "/img/app-icons/multisig.png",
    website: "https://multisig.meshjs.dev/features",
    source: null,
    category: "wallet",
    properties: [],
    maintainerPick: true,
    walletFeatures: {
      platforms: ["web"],
      custody: "non-custodial",
      features: ["governance", "multi-asset"],
      type: "light",
    },
  },
  {
    title: "Tempo",
    description:
      "Governance tool that streamlines Cardano's decision making. Helps DReps register, gain delegations, and engage delegators; supports DAOs and SPOs too.",
    tagline: "Governance tool for DReps to register and engage",
    preview: require("./app-screenshots/tempo.webp"),
    extraPreviews: [
      require("./app-screenshots/tempo-dreps.webp"),
      require("./app-screenshots/tempo-governance-actions.webp"),
    ],
    icon: "/img/app-icons/tempo.png",
    website: "https://tempo.vote",
    source: null,
    category: "governance",
    properties: ["drepdelegation"],
    maintainerPick: false,
  },
  {
    title: "Begin Wallet",
    description:
      "Non-custodial Cardano wallet for browser and mobile with payment links, deep-link support, Begin ID usernames (ENS-style), and Ledger and Keystone hardware support.",
    tagline: "Non-custodial Cardano wallet for browser and mobile",
    icon: "/img/app-icons/begin.jpg",
    website: "https://begin.is",
    source: null,
    category: "wallet",
    properties: ["nft"],
    maintainerPick: false,
    walletFeatures: {
      platforms: ["ios", "android", "browser"],
      custody: "non-custodial",
      features: ["nft", "dapp-connector", "hardware-wallet", "qr-claim", "easy-setup"],
      type: "light",
    },
  },
  {
    title: "Onboard Ninja",
    description:
      "Lets Cardano creators distribute airdrops at in-person events. Attendees scan a code, claim tokens to their wallet, and walk away onboarded.",
    tagline: "In-person Cardano airdrop distribution platform",
    preview: require("./app-screenshots/onboard-ninja.webp"),
    icon: "/img/app-icons/onboard-ninja.png",
    website: "https://onboard.ninja",
    source: null,
    category: "distribution",
    properties: ["nft"],
    maintainerPick: false,
    x: "BeginWallet",
  },
  {
    title: "Stuff.io",
    description:
      "Digital-ownership platform on Cardano letting consumers own, share, gift, or resell their movies, music, ebooks, audiobooks, and podcasts as NFTs.",
    tagline: "True digital ownership for media you can resell",
    preview: require("./app-screenshots/stuff-io.webp"),
    extraPreviews: [
      require("./app-screenshots/stuff-io-store.webp"),
    ],
    icon: "/img/app-icons/stuff-io.png",
    website: "https://stuff.io",
    source: null,
    category: "marketplace",
    properties: [],
    maintainerPick: false,
    x: "stuff_io",
  },
  {
    title: "Veridian Wallet",
    description:
      "Manages identity across platforms using decentralized public key infrastructure and verifiable credentials. Built on KERI, optionally anchored to Cardano.",
    tagline: "Decentralized identity and verifiable credentials",
    icon: "/img/app-icons/veridian-wallet.png",
    website: "https://www.veridian.id/",
    source: "https://github.com/veridian-id/veridian-wallet",
    category: "identity",
    properties: ["opensource"],
    maintainerPick: false,
    spotlight: {
      url: "https://developers.cardano.org/blog/2025-11-07-media-cardano-developer-office-hours/",
      title: "Cardano Developer Office Hours",
      date: "2025-11-07",
    },
  },
  {
    title: "Governance Space",
    description:
      "Blockchain governance platform for DAOs, projects, and institutions, providing indexing and analytics for DReps, governance actions, and committee work.",
    tagline: "Indexer and analytics for Cardano governance",
    preview: require("./app-screenshots/governance-space.webp"),
    extraPreviews: [
      require("./app-screenshots/governance-space-analytics.webp"),
      require("./app-screenshots/governance-space-committees.webp"),
    ],
    icon: "/img/app-icons/govspace.png",
    website: "https://governancespace.com/",
    source: null,
    category: "governance",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "Adastack.io",
    description:
      "Comprehensive Cardano ecosystem explorer: Explore intro guides, wallets, DApps, NFTs, games, governance, Project Catalyst, DAOs, development, sidechains, L2s and more.",
    tagline: "Cardano ecosystem explorer and intro guide hub",
    preview: require("./app-screenshots/adastack-io.webp"),
    extraPreviews: [
      require("./app-screenshots/adastack-io-dapps.webp"),
      require("./app-screenshots/adastack-io-development.webp"),
    ],
    icon: "/img/app-icons/adastack-io.png",
    website: "https://www.adastack.io",
    source: null,
    category: "ecosystem",
    properties: [],
    maintainerPick: false,
    x: "adastackio",
  },
  {
    title: "ADAM Cardano App",
    description:
      "Mobile app (iOS and Android) for tracking your Cardano wallets, staking rewards, and funds in one cohesive interface, with price widgets and insights.",
    tagline: "iOS and Android tracker for Cardano wallets",
    preview: require("./app-screenshots/adam-cardano-app.webp"),
    icon: "/img/app-icons/adam-cardano-app.png",
    website: "https://androdevs.de",
    source: null,
    category: "other",
    properties: ["nft"],
    maintainerPick: false,
  },
  {
    title: "Governance Voting Tool",
    description:
      "Simple voting tool for Cardano stakeholders to participate in on-chain governance with clear ballot UI, DRep info, and action explanations.",
    tagline: "Simple on-chain governance voting tool",
    icon: "/img/app-icons/cardano-governance-voting-tool.png",
    website: "https://voting.cardanofoundation.org/",
    source: "https://github.com/cardano-foundation/cardano-governance-voting-tool",
    category: "governance",
    properties: ["opensource"],
    maintainerPick: false,
  },
  {
    title: "Andamio",
    description:
      "Verified trust protocol for distributed work on Cardano. Organizations mint credentials and find contributors; individuals learn, join, and launch projects.",
    tagline: "Verified credentials and project work coordination",
    preview: require("./app-screenshots/andamio.webp"),
    extraPreviews: [
      require("./app-screenshots/andamio-courses.webp"),
    ],
    icon: "/img/app-icons/andamio.jpg",
    website: "https://www.andamio.io/",
    source: null,
    category: "identity",
    properties: [],
    maintainerPick: false,
    x: "andamio_teams",
  },
  {
    title: "CSWAP",
    description:
      "CSWAP Systems is a next-gen decentralized exchange (DEX) that bridges tokens, NFTs, and real-world assets in one seamless trading ecosystem. ",
    tagline: "DEX for tokens, NFTs, and real-world assets",
    preview: require("./app-screenshots/cswap.webp"),
    extraPreviews: [
      require("./app-screenshots/cswap-farms.webp"),
    ],
    icon: "/img/app-icons/cswap.jpg",
    statsLabel: "cswap",
    website: "https://www.cswap.fi/",
    source: null,
    category: "dex",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "FluidTokens",
    description:
      "Cardano-Bitcoin DeFi protocol covering lending, borrowing, staking, sponsored transactions, rental positions, and boosted-stake products.",
    tagline: "Cardano-Bitcoin lending and borrowing protocol",
    preview: require("./app-screenshots/fluidtokens.webp"),
    extraPreviews: [
      require("./app-screenshots/fluidtokens-borrow.webp"),
      require("./app-screenshots/fluidtokens-lend.webp"),
      require("./app-screenshots/fluidtokens-staking.webp"),
    ],
    icon: "/img/app-icons/fluidtoken.png",
    statsLabel: "fluid-tokens",
    website: "https://fluidtokens.com/",
    source: "https://github.com/fluidtokens",
    category: "lending",
    properties: ["opensource"],
    maintainerPick: false,
    x: "FluidTokens",
    spotlight: {
      url: "https://developers.cardano.org/blog/2025-02-03-february/",
      title: "Cardano Developer Spotlight: February 2025",
      date: "2025-02-03",
    },
  },
  {
    title: "Iagon",
    description:
      "Iagon is an AI-driven shared storage and compute economy. Bridging decentralization with compliance to revolutionize cloud services.",
    tagline: "Decentralized storage and compute marketplace",
    preview: require("./app-screenshots/iagon.webp"),
    icon: "/img/app-icons/iagon.png",
    website: "https://iagon.com",
    source: null,
    category: "marketplace",
    properties: [],
    maintainerPick: false,
    x: "IagonOfficial",
    spotlight: {
      url: "https://developers.cardano.org/blog/2025-09-29-september/",
      title: "Cardano Developer Spotlight: September 2025",
      date: "2025-09-29",
    },
  },
  {
    title: "VyFinance",
    description:
      "Cardano DeFi protocol with a decentralized exchange, redistributive BAR mechanism, governance, lottery, and token and NFT vaults bundled together.",
    tagline: "DeFi protocol with DEX, vaults, and governance",
    preview: require("./app-screenshots/vyfinance.webp"),
    extraPreviews: [
      require("./app-screenshots/vyfinance-governance.webp"),
      require("./app-screenshots/vyfinance-lottery.webp"),
    ],
    icon: "/img/app-icons/vyfinance.png",
    statsLabel: "vyfinance",
    website: "https://vyfi.io",
    source: null,
    category: "dex",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "Splash",
    description:
      "Open-source decentralized protocol for efficient market-making and trading on Cardano, with batched settlement and gas-efficient routing.",
    tagline: "Open-source market-making and trading protocol",
    preview: require("./app-screenshots/splash.webp"),
    icon: "/img/app-icons/splash.svg",
    statsLabel: "splash",
    website: "https://www.splash.trade/",
    source: "https://github.com/splashprotocol/splash-core",
    category: "dex",
    properties: ["opensource"],
    maintainerPick: false,
  },
  {
    title: "Palmyra",
    description:
      "Real-world-asset tokenization on Cardano focused on underserved commodities, opening fractional investment access to producers and traders.",
    tagline: "Tokenization for underserved RWA commodities",
    preview: require("./app-screenshots/palmyra.webp"),
    extraPreviews: [
      require("./app-screenshots/palmyra-aprcalc.webp"),
      require("./app-screenshots/palmyra-portal.webp"),
    ],
    icon: "/img/app-icons/palmyra.png",
    website: "https://palmeconomy.io/",
    source: "https://github.com/zenGate-Global/winter-cardano",
    category: "marketplace",
    properties: ["opensource"],
    maintainerPick: false,
    x: "palmeconomy",
  },
  {
    title: "Optim Finance",
    description:
      "Decentralized yield optimization on Cardano with a suite of vaults that auto-compound staking, lending, and DEX-LP positions to maximize yield.",
    tagline: "Yield optimization suite for Cardano DeFi",
    preview: require("./app-screenshots/optim-finance.webp"),
    icon: "/img/app-icons/optim-finance.jpg",
    website: "https://www.optim.finance/",
    source: null,
    category: "lending",
    properties: [],
    maintainerPick: false,
    x: "OptimFi",
  },
  {
    title: "Farmroll",
    description:
      "Cardano community engagement platform with token-gated rewards, automated participation tracking, and AI-driven campaign tools for projects.",
    tagline: "AI-driven community engagement and rewards",
    icon: "/img/app-icons/farmroll.png",
    website: "https://farmroll.io/",
    source: null,
    category: "other",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "Empowa",
    description:
      "Join a RWA project looking to enable 1 million African families to become owners of a climate-smart home across Africa by 2030.",
    tagline: "RWA project for climate-smart housing in Africa",
    preview: require("./app-screenshots/empowa.webp"),
    icon: "/img/app-icons/empowa.png",
    website: "https://empowa.io/",
    source: null,
    category: "marketplace",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "Strike Finance",
    description:
      "DeFi derivatives protocol on Cardano offering perpetual futures with on-chain margin, leverage, and oracle-priced settlement.",
    tagline: "Perpetual futures derivatives protocol on Cardano",
    preview: require("./app-screenshots/strike.webp"),
    icon: "/img/app-icons/strike.png",
    statsLabel: "strike-finance",
    website: "https://www.strikefinance.org/",
    source: "https://github.com/strike-finance/perpetuals-smart-contracts",
    category: "dex",
    properties: ["opensource"],
    maintainerPick: false,
    x: "strikeperps",
  },
  {
    title: "Snek.fun",
    description:
      "Fair-launch memecoin launchpad on Cardano. Tokens launch in seconds for a flat fee with built-in liquidity protection and no team allocations.",
    tagline: "Fair-launch memecoin launchpad on Cardano",
    preview: require("./app-screenshots/snek-fun.webp"),
    icon: "/img/app-icons/snek-fun.jpg",
    website: "https://snek.fun/",
    source: null,
    category: "marketplace",
    properties: [],
    maintainerPick: false,
    x: "snekdotfun",
  },
  {
    title: "Xerberus",
    description:
      "Xerberus' Risk Ratings deliver automated, objective, and real-time insights derived from on-chain data, providing investors and dApps with accurate risk assessments.",
    tagline: "Real-time on-chain risk ratings for assets",
    preview: require("./app-screenshots/xerberus.webp"),
    extraPreviews: [
      require("./app-screenshots/xerberus-asset.webp"),
      require("./app-screenshots/xerberus-incidents.webp"),
      require("./app-screenshots/xerberus-tailrisk.webp"),
    ],
    icon: "/img/app-icons/xerberus.jpg",
    website: "https://www.xerberus.io/",
    source: null,
    category: "analytics",
    properties: [],
    maintainerPick: false,
    x: "Xerberus",
  },
  {
    title: "Masumi",
    description:
      "Masumi is a decentralized protocol empowering AI agents to collaborate seamlessly and monetize their services efficiently.",
    tagline: "Decentralized protocol for AI agent collaboration",
    preview: require("./app-screenshots/masumi.webp"),
    extraPreviews: [
      require("./app-screenshots/masumi-agent-explorer.webp"),
    ],
    icon: "/img/app-icons/masumi.png",
    statsLabel: "masumi",
    website: "https://www.masumi.network",
    source: "https://github.com/masumi-network",
    category: "marketplace",
    properties: ["opensource"],
    maintainerPick: false,
    x: "MasumiNetwork",
    spotlight: {
      url: "https://developers.cardano.org/blog/2025-06-24-june/",
      title: "Cardano Developer Interview: June 2025",
      date: "2025-06-24",
    },
  },
  {
    title: "Finest",
    description:
      "Invest in tokenized real-world assets on Cardano. Fully regulated and compliant under European securities frameworks for institutional access.",
    tagline: "Tokenized real-world asset investing in Europe",
    preview: require("./app-screenshots/finest.webp"),
    extraPreviews: [
      require("./app-screenshots/finest-asset.webp"),
    ],
    icon: "/img/app-icons/finest.png",
    website: "https://www.finest.investments/",
    source: null,
    category: "marketplace",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "Butane",
    description:
      "Decentralized synthetics platform on Cardano enabling on-chain price exposure to off-chain assets via collateralized synthetic positions.",
    tagline: "Decentralized synthetics platform on Cardano",
    icon: "/img/app-icons/butane.jpg",
    website: "https://butane.dev/",
    source: "https://github.com/butaneprotocol/butane-contracts",
    category: "lending",
    properties: ["opensource"],
    maintainerPick: false,
  },
  {
    title: "Bodega Market",
    description:
      "Prediction market on Cardano for speculating on real-world event outcomes. Settles outcomes on-chain using oracle data and Plutus smart contracts.",
    tagline: "Cardano prediction market for real-world events",
    preview: require("./app-screenshots/bodega.webp"),
    extraPreviews: [
      require("./app-screenshots/bodega-market.webp"),
    ],
    icon: "/img/app-icons/bodega.png",
    statsLabel: "bodega",
    website: "https://v3.bodegamarket.io",
    source: "https://github.com/bodega-market/bodega-market-smart-contracts",
    category: "marketplace",
    properties: ["opensource"],
    maintainerPick: false,
  },
  {
    title: "Infinity Rising",
    description:
      "Open-world sandbox MMO and multiverse simulator set between Cornucopias in the sky, the broken Earth below, and worlds beyond. Explore, craft, build, trade.",
    tagline: "Open-world sandbox MMO and multiverse simulator",
    preview: require("./app-screenshots/infinity-rising.webp"),
    extraPreviews: [
      require("./app-screenshots/infinity-rising-leaderboards.webp"),
      require("./app-screenshots/infinity-rising-pools.webp"),
    ],
    icon: "/img/app-icons/infinity-rising.jpg",
    website: "https://infinityrising.com",
    source: null,
    category: "game",
    properties: [],
    maintainerPick: false,
    x: "InfinityRisingX",
  },
  {
    title: "Reeve",
    description:
      "Project (also known as Ledger on the Blockchain or LOB) developing a Cardano-based decentralized ledger for digital recording of accounting data.",
    tagline: "Decentralized ledger for accounting records",
    icon: "/img/brand-assets/cardano-starburst-blue.svg",
    metadataLabel: 1447,
    website: "https://www.cardanofoundation.org/reeve#mission",
    source: "https://github.com/cardano-foundation/cf-reeve-platform",
    category: "notary",
    properties: ["opensource"],
    maintainerPick: false,
  },
  {
    title: "Asteria",
    description:
      "Fully on-chain strategy game built for developers. Pilot a spaceship across a 2D grid where every entity is a Cardano eUTXO and Plutus contract.",
    tagline: "On-chain strategy game where everything is a UTxO",
    preview: require("./app-screenshots/asteria.webp"),
    extraPreviews: [
      require("./app-screenshots/asteria-leaderboard.webp"),
    ],
    icon: "/img/app-icons/asteria.png",
    website: "https://asteria.txpipe.io",
    source: "https://github.com/txpipe/asteria",
    category: "game",
    properties: ["opensource"],
    maintainerPick: false,
  },
  {
    title: "Ale & Axes",
    description:
      "Mobile and browser fantasy RPG built on Cardano. NFTs unlock in-game perks, advanced tokenomics reward long-term play, and web2 and web3 gamers play together.",
    tagline: "Mobile and browser fantasy RPG on Cardano",
    preview: require("./app-screenshots/ale-axes.webp"),
    extraPreviews: [
      require("./app-screenshots/ale-axes-town.webp"),
      require("./app-screenshots/ale-axes-boss.webp"),
    ],
    icon: "/img/app-icons/ale-axes.jpg",
    website: "https://aleaxes.com/",
    source: null,
    category: "game",
    properties: [],
    maintainerPick: true,
  },
  {
    title: "Clarity Protocol",
    description:
      "Community governance and management toolkit usable by any Cardano project. Provides proposal flows, voting, treasury controls, and member registries.",
    tagline: "Community governance toolkit for Cardano projects",
    preview: require("./app-screenshots/clarity-protocol.webp"),
    extraPreviews: [
      require("./app-screenshots/clarity-protocol-daos.webp"),
      require("./app-screenshots/clarity-protocol-dreps.webp"),
    ],
    icon: "/img/app-icons/clarity-protocol.jpg",
    website: "https://www.clarity.community/",
    source: null,
    category: "governance",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "Indigo",
    description:
      "Autonomous synthetics protocol on Cardano for on-chain price exposure to real-world assets. Mints iAssets backed by collateralized debt positions.",
    tagline: "Synthetics protocol for on-chain RWA exposure",
    preview: require("./app-screenshots/indigo.webp"),
    extraPreviews: [
      require("./app-screenshots/indigo-earn.webp"),
      require("./app-screenshots/indigo-dao.webp"),
    ],
    icon: "/img/app-icons/indy.png",
    statsLabel: "indigo-protocol",
    website: "https://indigoprotocol.io/",
    source: "https://github.com/IndigoProtocol/indigo-upgrade-details-v2",
    category: "lending",
    properties: ["opensource"],
    maintainerPick: false,
    x: "indigo_protocol",
  },
  {
    title: "Arp Radio",
    description:
      "Cardano music ecosystem player. Discover, mint, and play CIP-60 music NFT collections in a custom audio player tuned to consensus and slot timing.",
    tagline: "Music NFT player based on CIP-60 token standard",
    preview: require("./app-screenshots/arp-radio.webp"),
    extraPreviews: [
      require("./app-screenshots/arp-radio-assets.webp"),
    ],
    icon: "/img/app-icons/arp-radio.webp",
    website: "https://arpradio.media",
    source: null,
    category: "other",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "CGOV",
    description:
      "A governance monitoring dashboard to track and analyze on-chain governance actions, including active, ratified, and expired proposals on the Cardano blockchain.",
    tagline: "Governance dashboard for proposals and voting",
    preview: require("./app-screenshots/cgov.webp"),
    extraPreviews: [
      require("./app-screenshots/cgov-drep.webp"),
      require("./app-screenshots/cgov-proposal.webp"),
      require("./app-screenshots/cgov-treasury.webp"),
    ],
    icon: "/img/app-icons/cgov.png",
    website: "https://app.cgov.io/",
    source: "https://github.com/nomos-guild/cgov",
    category: "governance",
    properties: ["opensource"],
    maintainerPick: false,
  },
  {
    title: "Sundae Treasury Dashboard",
    description:
      "A smart contract-based treasury management platform by Sundae Labs for transparent milestone-based fund disbursements from Cardano governance actions.",
    tagline: "Milestone-based treasury disbursement platform",
    preview: require("./app-screenshots/sundae-treasury-dashboard.webp"),
    extraPreviews: [
      require("./app-screenshots/sundae-treasury-dashboard-budget.webp"),
      require("./app-screenshots/sundae-treasury-dashboard-project.webp"),
    ],
    icon: "/img/app-icons/sundae-treasury.svg",
    website: "https://treasury.sundae.fi/",
    source: "https://github.com/SundaeSwap-finance/treasury-contracts",
    category: "governance",
    properties: ["opensource"],
    maintainerPick: false,
  },
  {
    title: "Supply Summary",
    description:
      "Explore historical trends in Cardano's ada supply distribution, including reserves, rewards, treasury, and deposits across epochs.",
    tagline: "Historical Ada supply and treasury distribution",
    icon: "/img/brand-assets/cardano-starburst-blue.svg",
    website: "https://cardano.org/insights/supply/summary/",
    source: null,
    category: "governance",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "WanBridge",
    description:
      "Decentralized cross-chain bridge infrastructure connecting Cardano with multiple EVM and non-EVM networks via threshold-signature relayers.",
    tagline: "Cross-chain bridge for EVM and non-EVM networks",
    preview: require("./app-screenshots/wanbridge.webp"),
    extraPreviews: [
      require("./app-screenshots/wanbridge-dashboard.webp"),
    ],
    icon: "/img/app-icons/wanbridge.svg",
    statsLabel: "wanchain",
    website: "https://bridge.wanchain.org/AssetBridge",
    source: null,
    category: "bridge",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "UVerify",
    description: "Every fingerprint is a fully interactive decentralized app: customziable, shareable, instantly verifiable, and permanent. No blockchain experience required.",
    tagline: "UVerify records tamper-proof fingerprints on Cardano",
    preview: require("./app-screenshots/uverify.webp"),
    extraPreviews: [
      require("./app-screenshots/uverify-file-integrity.webp"),
      require("./app-screenshots/uverify-connected-goods.webp"),
    ],
    icon: "/img/app-icons/uverify.png",
    statsLabel: "uverify",
    website: "https://uverify.io",
    source: "https://github.com/UVerify-io",
    category: "notary",
    properties: ["opensource"],
    maintainerPick: false,
    x: "uvfyhq",
    spotlight: {
      url: "https://developers.cardano.org/blog/2025-06-13-media-cardano-developer-office-hours/",
      title: "Cardano Developer Office Hours",
      date: "2025-06-13",
    },
  },
  {
    title: "CommitProof",
    description: "Prove what you knew and when. Hash any file or text locally, then commit the proof to Cardano. Your original never leaves your device. The timestamp is public and verifiable.",
    tagline: "Tamper-proof timestamps for files and ideas",
    preview: require("./app-screenshots/commitproof.webp"),
    extraPreviews: [
      require("./app-screenshots/commitproof-committed.webp"),
      require("./app-screenshots/commitproof-verify.webp"),
    ],
    icon: "/img/app-icons/commitproof.svg",
    statsLabel: "commitproof",
    metadataLabel: 8413,
    website: "https://commitproof.com",
    source: null,
    category: "notary",
    properties: [],
    maintainerPick: false,
    x: "CommitProof",
  },
  {
    title: "Plutus Quiz V1000",
    description:
      "Free-to-enter knowledge quiz built on Cardano Plutus smart contracts. Players submit encrypted answers on-chain; the highest scorer claims the prize.",
    tagline: "On-chain Plutus quiz with prize pool",
    preview: require("./app-screenshots/plutus-quiz-v1000.webp"),
    icon: "/img/app-icons/gnp1quiz.jpeg",
    statsLabel: "GNP1Quiz",
    website: "https://server-tools.grahamsnumberplus1.com/quiz_V1000/quiz-V1000.html",
    source: null,
    category: "game",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "TapDano",
    description: "Verifiable proof infrastructure combining NFC hardware identity with on-chain records on Cardano. Enables cryptographic proof of attendance and compliance.",
    tagline: "NFC hardware identity with on-chain proof",
    preview: require("./app-screenshots/tapdano.webp"),
    icon: "/img/app-icons/tapdano.png",
    metadataLabel: 544,
    website: "https://tapdano.com",
    source: null,
    category: "identity",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "Claimpaign",
    description:
      "Cardano airdrop tool for real-world token distribution. Recipients claim from QR codes instead of receiving wallet pushes, putting them in control (CIP-99).",
    tagline: "QR-based airdrop tool for in-person campaigns",
    preview: require("./app-screenshots/claimpaign.webp"),
    extraPreviews: [
      require("./app-screenshots/claimpaign-qrcodes.webp"),
      require("./app-screenshots/claimpaign-analytics.webp"),
    ],
    icon: "/img/app-icons/claimpaign.png",
    statsLabel: "claimpaign",
    metadataLabel: 8414,
    website: "https://claimpaign.com",
    source: null,
    category: "distribution",
    properties: ["nft"],
    maintainerPick: false,
    x: "claimpaign",
  },
  {
    title: "Wayup",
    description:
      "Cardano NFT marketplace by Anvil. Continues the smart contracts of JpgStore as the platform sunsets, so existing listings and royalties keep working.",
    tagline: "NFT marketplace by Anvil, keeps JpgStore listings working",
    preview: require("./app-screenshots/wayup.webp"),
    extraPreviews: [
      require("./app-screenshots/wayup-home.webp"),
    ],
    icon: "/img/app-icons/wayup.png",
    statsLabel: "wayup",
    website: "https://www.wayup.io",
    source: null,
    category: "marketplace",
    properties: ["nft"],
    maintainerPick: true,
    x: "wayupio",
  },
  {
    title: "Surf Lending",
    description:
      "Pooled lending protocol with isolated markets, each with its own risk profile, for earning interest and borrowing against Cardano native tokens.",
    tagline: "Isolated lending markets on Cardano",
    preview: require("./app-screenshots/surflending.webp"),
    extraPreviews: [
      require("./app-screenshots/surflending-staking.webp"),
    ],
    icon: "/img/app-icons/surflending.png",
    website: "https://surflending.org",
    source: null,
    category: "lending",
    properties: [],
    maintainerPick: false,
    x: "surfcardano",
  },
  {
    title: "Hizz",
    description:
      "Hizz is a live Cardano trading terminal for fast token discovery, AI-powered signals, smart wallet tracking, and seamless trade execution across the Cardano ecosystem.",
    tagline: "The Cardano terminal for AI signals and smart trading.",
    preview: require("./app-screenshots/hizz.webp"),
    extraPreviews: [
      require("./app-screenshots/hizz_pair.webp"),
      require("./app-screenshots/hizz_signal.webp"),
    ],
    icon: "/img/app-icons/hizz.png",
    website: "https://www.hizz.io",
    source: null,
    category: "analytics",
    properties: [],
    maintainerPick: false,
    x: "hizz_io",
  },
  {
    title: "Extended UTxO",
    description:
      "An interactive course on Cardano's Extended UTxO model. Work through playgrounds and simulators, then build and validate your own transactions in a sandbox.",
    tagline: "Interactive course on Cardano's eUTxO model",
    preview: require("./app-screenshots/extended-utxo.webp"),
    extraPreviews: [
      require("./app-screenshots/extended-utxo-journey.webp"),
      require("./app-screenshots/extended-utxo-builder.webp"),
    ],
    icon: "/img/app-icons/extended-utxo.svg",
    website: "https://extendedutxo.com",
    source: null,
    category: "education",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "Bending AI",
    description:
      "Cardano DeFi analytics platform with AI-powered insights, real-time token and wallet tracking, and on-chain data visualization for traders and investors.",
    tagline: "AI-powered Cardano DeFi analytics and tracking",
    preview: require("./app-screenshots/bending-ai.webp"),
    extraPreviews: [
      require("./app-screenshots/bending-ai-staking.webp"),
    ],
    icon: "/img/app-icons/bending-ai.png",
    website: "https://bending.ai",
    source: null,
    category: "analytics",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "DRepTalk",
    description:
      "Governance tool for Cardano: delegate your voting power to a DRep, register as a DRep, and discuss every on-chain governance action beside live vote data.",
    tagline: "Delegate, register as a DRep, and discuss governance",
    preview: require("./app-screenshots/dreptalk-home.webp"),
    extraPreviews: [
      require("./app-screenshots/dreptalk.webp"),
      require("./app-screenshots/dreptalk-discussion.webp"),
    ],
    icon: "/img/app-icons/dreptalk.svg",
    statsLabel: "dreptalk.com",
    website: "https://dreptalk.com",
    source: "https://github.com/katomm/dreptalk.com",
    category: "governance",
    properties: ["opensource", "drepdelegation"],
    maintainerPick: true,
    x: "dreptalkcom",
  },
  {
    title: "EchoForge",
    description: "EchoForge is a B2B2C identity and proof layer on Cardano. EchoCert verifies credentials, EchoUploader proves file, EchoID adds wallet identity through EchoDash.",
    tagline: "Anchoring and proof, building toward an identity layer",
    preview: require("./app-screenshots/EchoForge.jpg"),
    extraPreviews: [
      require("./app-screenshots/EchoCert.png"),
      require("./app-screenshots/EchoUploader.png"),
      require("./app-screenshots/EchoDash.png"),
    ],
    icon: "/img/app-icons/EchoForge.svg",
    website: "https://echoforgellc.tech",
    source: "https://github.com/EchoForge-Dev/Aiken_Smart-Contract",
    category: "notary",
    properties: ["opensource"],
    maintainerPick: false,
    x: "EchoForgeEF",
  },
  {
    title: "Adapools",
    description:
      "Adapools is a Cardano stake pool explorer with live block updates, epoch progress, pool metrics, delegation activity, and retirement filings.",
    tagline: "Live Cardano stake pool blocks and metrics",
    preview: require("./app-screenshots/adapools.webp"),
    extraPreviews: [
      require("./app-screenshots/adapools-discover.webp"),
      require("./app-screenshots/adapools-pool.webp"),
      require("./app-screenshots/adapools-retired.webp"),
    ],
    icon: "/img/app-icons/adapools.png",
    website: "https://adapools.xyz",
    source: "https://github.com/schmidko/adapools",
    category: "pooltool",
    properties: ["opensource"],
    maintainerPick: false,
  },
  {
    title: "Super Cardano",
    description:
      "Cardano token terminal and chain explorer on its own node and indexer, with a screener, charts, holders grouped by stake key, risk checks and a wallet lookup.",
    tagline: "Cardano token terminal and chain explorer",
    preview: require("./app-screenshots/super-cardano.webp"),
    extraPreviews: [
      require("./app-screenshots/super-cardano-token.webp"),
      require("./app-screenshots/super-cardano-holders.webp"),
    ],
    icon: "/img/app-icons/super-cardano.png",
    website: "https://supercardano.com",
    source: null,
    category: "analytics",
    properties: [],
    maintainerPick: false,
    x: "superonchain",
  },
  {
    title: "DRep Forum",
    description:
      "Discover DReps and voting histories, register or manage your DRep, delegate from your wallet, vote with rationales, and trace treasury withdrawals to funded projects and vendors.",
    tagline: "Explore DReps, register, vote, delegate & track treasury",
    preview: require("./app-screenshots/drep-forum.webp"),
    extraPreviews: [
      require("./app-screenshots/drep-forum-drep-profile.webp"),
      require("./app-screenshots/drep-forum-governance-action.webp"),
      require("./app-screenshots/drep-forum-epoch-report.webp"),
      require("./app-screenshots/drep-forum-vendors.webp"),
      require("./app-screenshots/drep-forum-stake-pools.webp"),
    ],
    icon: "/img/app-icons/drep-forum.svg",
    website: "https://drep.forum",
    source: null,
    category: "governance",
    properties: ["drepdelegation"],
    x: "DRepForum",
    maintainerPick: false,
  },
  {
    title: "SteelSwap",
    description:
      "Cardano aggregator that routes and splits each swap across pools on the major Cardano DEXes for a better total output, with price charts and order tracking.",
    tagline: "Cardano aggregator with multi-DEX split routing",
    preview: require("./app-screenshots/steelswap.webp"),
    icon: "/img/app-icons/steelswap.png",
    statsLabel: "steelswap",
    website: "https://steelswap.io",
    source: null,
    category: "dex",
    properties: [],
    maintainerPick: false,
    x: "SteelSwap",
  },
  {
    title: "1694.io",
    description:
      "Governance platform where DReps vote, draft rationales with AI, and share notes and CIP-179 polls with delegators. Includes treasury analytics and in-wallet delegation.",
    tagline: "DRep voting center with polls and treasury analytics",
    preview: require("./app-screenshots/1694-io.webp"),
    extraPreviews: [
      require("./app-screenshots/1694-io-voting-center.webp"),
      require("./app-screenshots/1694-io-ai-rationale.webp"),
      require("./app-screenshots/1694-io-analytics.webp"),
    ],
    icon: "/img/app-icons/1694-io.png",
    metadataLabel: 16940,
    website: "https://www.1694.io",
    source: "https://github.com/lidonation/www.1694.io",
    category: "governance",
    properties: ["opensource", "drepdelegation"],
    maintainerPick: false,
  },
  {
    title: "Seedelf Wallet",
    description:
      "Cardano wallet for Chrome with a private balance beside the public account: stake, vote, swap and use dApps, then pay anyone's Seedelf privately.",
    tagline: "Cardano wallet with private payments built in",
    preview: require("./app-screenshots/seedelf-wallet.webp"),
    icon: "/img/app-icons/seedelf-wallet.png",
    statsLabel: "seedelf",
    website: "https://www.logicalmechanism.io/seedelf",
    source: "https://github.com/logical-mechanism/Seedelf-Wallet",
    category: "wallet",
    properties: ["opensource", "nft", "drepdelegation"],
    x: "LogicalMechnism",
    maintainerPick: false,
    walletFeatures: {
      platforms: ["browser"],
      custody: "non-custodial",
      features: ["staking", "governance", "nft", "multi-asset", "dapp-connector", "multi-account", "dex"],
      type: "light",
    },
  },
  {
    title: "BlockSign",
    description:
      "BlockSign lets users sign PDFs and optionally anchor document hashes on Cardano to verify document integrity without storing the documents on-chain.",
    tagline: "Digital signatures with Cardano verification",
    preview: require("./app-screenshots/blocksign.webp"),
    icon: "/img/app-icons/blocksign.svg",
    website: "https://blocksign.io",
    statsLabel: "blocksign.io",
    source: null,
    category: "notary",
    properties: [],
    maintainerPick: false,
  },
  {
    title: "NeonSoup",
    description: "Cardano DEX with shared liquidity that fills swaps from on-chain offers. Orders are grouped, built and batched in your own wallet, with no batchers or central order book.",
    tagline: "Shared-liquidity Cardano DEX with wallet-side execution",
    preview: require("./app-screenshots/neonsoup-1.webp"),
    extraPreviews: [
      require("./app-screenshots/neonsoup-2.webp"),
      require("./app-screenshots/neonsoup-3.webp"),
      require("./app-screenshots/neonsoup-4.webp"),
      require("./app-screenshots/neonsoup-5.webp"),
    ],
    icon: "/img/app-icons/neonsoup.png",
    website: "https://neonsoup.trade",
    source: "https://github.com/GameChangerFinance/NeonSoup",
    category: "dex",
    properties: [
      "opensource",
    ],
    maintainerPick: false,
  },
  {
    title: "PING",
    description:
      "Real-time paddle game in your browser with free solo, Head-to-Head and tournament modes, plus a nine-boss campaign. Optional paid matches on Cardano settle through smart contracts.",
    tagline: "A free, real-time paddle game in your browser",
    preview: require("./app-screenshots/ping.webp"),
    extraPreviews: [
      require("./app-screenshots/ping-modes.webp"),
      require("./app-screenshots/ping-parquet.webp"),
      require("./app-screenshots/ping-pitch.webp"),
      require("./app-screenshots/ping-gauntlet.webp"),
      require("./app-screenshots/ping-breakout.webp"),
    ],
    icon: "/img/app-icons/ping.svg",
    website: "https://playping.app",
    source: null,
    category: "game",
    properties: [],
    maintainerPick: false,
    x: "pingthegame",
  },
];

export const TagList = Object.keys(Tags);

// Recent submissions count: the last N entries appended to Showcases get a NEW badge.
// New entries are conventionally appended at the end (see add-app.md).
export const RECENT_APPS_COUNT = 5;

// Length constraints enforced by the schema validator and documented in add-app.md.
export const TITLE_MAX_LEN = 25;
export const TAGLINE_MAX_LEN = 60;
export const DESCRIPTION_MIN_LEN = 120;
export const DESCRIPTION_MAX_LEN = 180;

// Derive a stable URL slug from each Showcase title. Mirrors scripts/generate-apps-metadata.js
// so /apps/<slug> in the runtime matches the routes registered by plugins/apps-routes.
function slugifyTitle(title) {
  return title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
Showcases.forEach((showcase) => {
  showcase.slug = slugifyTitle(showcase.title);
});

// Wallets declare their platforms in walletFeatures, so the "mobile" property is
// derived from ios/android instead of being maintained by hand next to it.
// Mirrors isMobileWallet() in scripts/lib/parse-apps.cjs.
const MOBILE_PLATFORMS = ["ios", "android"];
Showcases.forEach((showcase) => {
  const platforms = showcase.walletFeatures?.platforms;
  if (!Array.isArray(platforms) || !Array.isArray(showcase.properties)) return;
  if (showcase.properties.includes("mobile")) {
    throw new Error(
      `Showcase site with title=${showcase.title} contains errors:\nDo not set the mobile property on a wallet. It is derived from walletFeatures.platforms (ios, android).`
    );
  }
  if (platforms.some((p) => MOBILE_PLATFORMS.includes(p))) {
    showcase.properties = [...showcase.properties, "mobile"];
  }
});

function sortShowcases() {
  let result = Showcases;

  // Sort by site name
  result = sortBy(result, (showcase) => showcase.title.toLowerCase());

  // Sort by favorite tag, favorite first
  result = sortBy(result, (showcase) => !showcase.maintainerPick);
  return result;
}

export const SortedShowcases = sortShowcases();

// Fail-fast on common errors
function ensureShowcaseValid(showcase) {
  function checkFields() {
    const keys = Object.keys(showcase);
    const validKeys = [
      "title",
      "slug",
      "description",
      "tagline",
      "preview",
      "extraPreviews",
      "website",
      "source",
      "category",
      "properties",
      "maintainerPick",
      "icon",
      "statsLabel",
      "metadataLabel",
      "statsNote",
      "walletFeatures",
      "spotlight",
      "x",
    ];
    const unknownKeys = difference(keys, validKeys);
    if (unknownKeys.length > 0) {
      throw new Error(
        `Site contains unknown attribute names=[${unknownKeys.join(",")}]`
      );
    }
  }

  function checkTitle() {
    if (!showcase.title) {
      throw new Error("Site title is missing");
    }
    if (showcase.title.length > TITLE_MAX_LEN) {
      throw new Error(
        `title exceeds ${TITLE_MAX_LEN} chars (${showcase.title.length}): ${showcase.title}`
      );
    }
  }

  function checkDescription() {
    if (!showcase.description) {
      throw new Error("Site description is missing");
    }
    const len = showcase.description.length;
    if (len < DESCRIPTION_MIN_LEN || len > DESCRIPTION_MAX_LEN) {
      throw new Error(
        `description must be ${DESCRIPTION_MIN_LEN}-${DESCRIPTION_MAX_LEN} chars, got ${len}: ${showcase.description}`
      );
    }
  }

  function checkWebsite() {
    if (!showcase.website) {
      throw new Error("Site website is missing");
    }
    const isHttpUrl =
      showcase.website.startsWith("http://") ||
      showcase.website.startsWith("https://");
    if (!isHttpUrl) {
      throw new Error(
        `Site website does not look like a valid url: ${showcase.website}`
      );
    }
  }

  function checkPreview() {
    if (showcase.preview == null) return; // optional, card omits the image area entirely
    if (
      showcase.preview instanceof String &&
      (showcase.preview.startsWith("http") || showcase.preview.startsWith("//"))
    ) {
      throw new Error(
        `Site has bad image preview=[${showcase.preview}].\nThe image should be hosted on the Developer Portal GitHub, and not use remote HTTP or HTTPS URLs`
      );
    }
  }

  function checkCategory() {
    if (!showcase.category || typeof showcase.category !== "string") {
      throw new Error(`Missing or invalid category: ${JSON.stringify(showcase.category)}`);
    }
    if (!Categories[showcase.category]) {
      throw new Error(
        `Unknown category=${showcase.category}\nAvailable categories: ${CategoryList.join(", ")}`
      );
    }
  }

  function checkProperties() {
    if (!Array.isArray(showcase.properties)) {
      throw new Error(`properties must be an array, got ${typeof showcase.properties}`);
    }
    const unknown = difference(showcase.properties, PropertyList);
    if (unknown.length > 0) {
      throw new Error(
        `Unknown properties=[${unknown.join(",")}]\nAvailable properties: ${PropertyList.join(", ")}`
      );
    }
  }

  function checkBooleanFlags() {
    for (const key of ["maintainerPick"]) {
      if (typeof showcase[key] !== "boolean") {
        throw new Error(`${key} must be a boolean, got ${typeof showcase[key]}`);
      }
    }
  }

  function checkOpenSource() {
    if (typeof showcase.source === "undefined") {
      throw new Error(
        "The source attribute is required.\nIf your Cardano project is not open-source, please make it explicit with 'source: null'"
      );
    } else {
      const hasOpenSourceProp = showcase.properties.includes("opensource");
      if (showcase.source === null && hasOpenSourceProp) {
        throw new Error(
          "You can't add the opensource property to a site that does not have a link to source code."
        );
      } else if (showcase.source && !hasOpenSourceProp) {
        throw new Error(
          "For open-source sites, please add 'opensource' to properties."
        );
      }
    }
  }

  function checkTagline() {
    if (showcase.tagline === undefined) return;
    if (typeof showcase.tagline !== "string" || !showcase.tagline.trim()) {
      throw new Error("tagline must be a non-empty string when set");
    }
    if (showcase.tagline.length > TAGLINE_MAX_LEN) {
      throw new Error(
        `tagline exceeds ${TAGLINE_MAX_LEN} chars (${showcase.tagline.length}): ${showcase.tagline}`
      );
    }
  }

  function checkMetadataLabel() {
    if (showcase.metadataLabel === undefined) return;
    if (!Number.isInteger(showcase.metadataLabel) || showcase.metadataLabel <= 0) {
      throw new Error(
        `metadataLabel must be a positive integer (CIP metadata label), got ${JSON.stringify(showcase.metadataLabel)}`
      );
    }
  }

  function checkX() {
    if (showcase.x === undefined) return;
    if (typeof showcase.x !== "string" || !/^[A-Za-z0-9_]{1,15}$/.test(showcase.x)) {
      throw new Error(
        `x must be a Twitter/X handle (1-15 chars, A-Z 0-9 _, no @, no URL), got ${JSON.stringify(showcase.x)}`
      );
    }
  }

  // walletFeatures drives the filters on /wallets. Unknown values used to build
  // fine and just dropped the wallet out of the matching filter without a word,
  // so every value is checked against the lists in walletFeatures.js.
  function checkWalletFeatures() {
    const wf = showcase.walletFeatures;
    if (wf === undefined) {
      if (showcase.category === "wallet") {
        throw new Error(
          "Wallet entries must define walletFeatures {platforms, custody, features, type}.\nWithout it the wallet never appears in the wallet finder on /wallets."
        );
      }
      return;
    }
    if (!wf || typeof wf !== "object" || Array.isArray(wf)) {
      throw new Error(
        "walletFeatures must be an object {platforms, custody, features, type}"
      );
    }
    const unknownKeys = difference(Object.keys(wf), [
      "platforms",
      "custody",
      "features",
      "type",
    ]);
    if (unknownKeys.length > 0) {
      throw new Error(
        `walletFeatures contains unknown attribute names=[${unknownKeys.join(",")}]`
      );
    }

    // platforms must name at least one, features may legitimately be empty
    for (const [key, allowed, required] of [
      ["platforms", WalletPlatformList, true],
      ["features", WalletFeatureList, false],
    ]) {
      const value = wf[key];
      if (!Array.isArray(value)) {
        throw new Error(
          `walletFeatures.${key} must be an array, got ${typeof value}`
        );
      }
      if (required && value.length === 0) {
        throw new Error(`walletFeatures.${key} must list at least one value`);
      }
      const unknown = difference(value, allowed);
      if (unknown.length > 0) {
        throw new Error(
          `Unknown walletFeatures.${key}=[${unknown.join(",")}]\nAvailable ${key}: ${allowed.join(", ")}`
        );
      }
    }

    for (const [key, allowed] of [
      ["custody", WalletCustodyList],
      ["type", WalletNodeTypeList],
    ]) {
      if (!allowed.includes(wf[key])) {
        throw new Error(
          `Unknown walletFeatures.${key}=${JSON.stringify(wf[key])}\nAvailable ${key}: ${allowed.join(", ")}`
        );
      }
    }
  }

  function checkSpotlight() {
    if (showcase.spotlight === undefined) return;
    const s = showcase.spotlight;
    if (!s || typeof s !== "object") {
      throw new Error("spotlight must be an object {url, title, date}");
    }
    for (const key of ["url", "title", "date"]) {
      if (typeof s[key] !== "string" || !s[key]) {
        throw new Error(`spotlight.${key} must be a non-empty string`);
      }
    }
    if (!/^https?:\/\//.test(s.url)) {
      throw new Error(`spotlight.url must be an http(s) URL: ${s.url}`);
    }
  }

  try {
    checkFields();
    checkTitle();
    checkDescription();
    checkWebsite();
    checkPreview();
    checkCategory();
    checkProperties();
    checkBooleanFlags();
    checkOpenSource();
    checkTagline();
    checkMetadataLabel();
    checkX();
    checkSpotlight();
    checkWalletFeatures();
  } catch (e) {
    throw new Error(
      `Showcase site with title=${showcase.title} contains errors:\n${e.message}`,
      { cause: e }
    );
  }
}

Showcases.forEach(ensureShowcaseValid);
