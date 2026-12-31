---
title: Ouroboros Genesis
slug: ouroboros-genesis
short: The Ouroboros version that lets a new or returning node find the honest chain on its own, by comparing how densely competing chains are filled with blocks. The mainnet configuration bundled with the Cardano node has selected it since release 11.2.4.
category: consensus
aliases: ["Genesis", "Genesis Mode"]
related: [ouroboros, ouroboros-praos, ouroboros-peras, long-range-attack, stake-bleeding-attack, proof-of-stake-attacks, genesis-block]
sources:
  - title: "Ouroboros Genesis: Composable Proof-of-Stake Blockchains with Dynamic Availability (IACR ePrint 2018/378)"
    url: "https://eprint.iacr.org/2018/378"
  - title: "cardano-node commit 790a72d: mainnet defaults to GenesisMode"
    url: "https://github.com/IntersectMBO/cardano-node/commit/790a72d"
  - title: "cardano-node 11.2.4 mainnet configuration (ConsensusMode)"
    url: "https://github.com/IntersectMBO/cardano-node/blob/11.2.4/configuration/cardano/mainnet-config.yaml"
  - title: "cardano-node 11.1.3 mainnet configuration (ConsensusMode)"
    url: "https://github.com/IntersectMBO/cardano-node/blob/11.1.3/configuration/cardano/mainnet-config.yaml"
---

Ouroboros Genesis solves the bootstrapping problem of proof of stake. Under [Ouroboros Praos](/glossary/ouroboros-praos) a node that is fully synced can safely follow the longest chain. A node that joins for the first time, or returns after a long absence, cannot tell an honest chain from a long fake one built with old keys, so it has to rely on trusted peers. The [Genesis paper](https://eprint.iacr.org/2018/378) by Christian Badertscher, Peter Gaži, Aggelos Kiayias, Alexander Russell, and Vassilis Zikas, published at ACM CCS 2018, showed how to remove that reliance. The name refers to the [genesis block](/glossary/genesis-block), which is all a node needs to start from.

The key idea is a new chain selection rule. When two chains split far in the past, the node does not compare their total length. It compares how many blocks each chain has in a window of slots right after the split and prefers the denser one. Honest stake produces blocks at a steady rate, so the honest chain is denser there, and an attacker working from old keys cannot match it. This is the defense against [long-range](/glossary/long-range-attack) and [stake-bleeding](/glossary/stake-bleeding-attack) attacks. Block production does not change, and a node that is caught up behaves as it does under Praos.

In the Cardano node, Genesis is a consensus mode set in the configuration file. Since the 11.2 series the configuration shipped for mainnet [defaults to `GenesisMode`](https://github.com/IntersectMBO/cardano-node/commit/790a72d), where releases up to [11.1.3](https://github.com/IntersectMBO/cardano-node/blob/11.1.3/configuration/cardano/mainnet-config.yaml) shipped `PraosMode`. The first public release of that series is [11.2.4](https://github.com/IntersectMBO/cardano-node/blob/11.2.4/configuration/cardano/mainnet-config.yaml) from December 2026. Operators can still set either mode in their own configuration.
