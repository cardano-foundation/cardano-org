---
title: Partner Chains
slug: partner-chains
short: Independent blockchains that connect to Cardano and can draw on its stake pool operators as validators, while running their own ledger, consensus, and token. Midnight is the best known example.
category: network
link: /layer-2
aliases: ["Partner Chain", "Partner Chains Toolkit"]
related: [midnight, sidechains, layer-2, bridge, stake-pool, hydra]
sources:
  - title: "Partner Chains Toolkit (archived repository)"
    url: "https://github.com/input-output-hk/partner-chains"
---

A partner chain is a blockchain with its own rules that is linked to Cardano. It keeps its own ledger and can choose its own consensus protocol and token, so it can offer features that Cardano's Layer 1 does not, such as built-in privacy. What it takes from Cardano is security and community. Cardano stake pool operators can act as its validators, and the chain follows Cardano to coordinate with it.

The software behind the concept is the [Partner Chains Toolkit](https://github.com/input-output-hk/partner-chains) from Input Output, a toolkit for maintaining and securing Substrate-based blockchains with the Cardano ecosystem. It serves both chain builders, who launch a new partner chain, and the operators who run its validators. [Midnight](/glossary/midnight) is the best known partner chain, and the toolkit's repository is now archived with the note that its development continues as part of Midnight.

A partner chain is close to what the glossary describes as a [sidechain](/glossary/sidechains), and it is not a [Layer 2](/glossary/layer-2) in the strict sense. A Layer 2 such as [Hydra](/glossary/hydra) settles on Cardano, while a partner chain runs its own consensus and validators. The [Layer 2 overview](/layer-2) lists the partner chains next to the Layer 2 protocols.
