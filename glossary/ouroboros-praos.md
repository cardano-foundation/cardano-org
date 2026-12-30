---
title: Ouroboros Praos
slug: ouroboros-praos
short: The Ouroboros version that has produced Cardano's blocks since the Shelley era. In every slot each stake pool privately checks with a verifiable random function whether it may produce the block.
category: consensus
aliases: ["Praos"]
related: [ouroboros, ouroboros-genesis, ouroboros-peras, vrf, kes, slot-leader, active-slot-coefficient, adaptive-corruption, d-parameter, leios]
sources:
  - title: "Ouroboros Praos: An adaptively-secure, semi-synchronous proof-of-stake protocol (IACR ePrint 2017/573)"
    url: "https://eprint.iacr.org/2017/573"
---

Ouroboros Praos is the member of the [Ouroboros](/glossary/ouroboros) family that decides who produces each block on Cardano. It was introduced in a [2017 paper](https://eprint.iacr.org/2017/573) by Bernardo David, Peter Gaži, Aggelos Kiayias, and Alexander Russell, and Cardano has used it since the [Shelley](/glossary/shelley) era. At first it ran in a transitional form in which the founding entities still produced part of the blocks, a share that the [d parameter](/glossary/d-parameter) reduced to zero.

Time is divided into one-second [slots](/glossary/slot). In every slot each stake pool evaluates a [verifiable random function](/glossary/vrf) with its own key. If the result falls below a threshold that grows with the pool's stake, the pool is a [slot leader](/glossary/slot-leader) and may produce a block, and it attaches the VRF proof so that everyone can check the claim afterwards. Because the lottery is private, nobody knows who leads a slot until the block appears, which protects leaders against targeted attacks and [adaptive corruption](/glossary/adaptive-corruption). Blocks are signed with [key-evolving signatures](/glossary/kes), so a key stolen later cannot be used to rewrite earlier history. The [active slot coefficient](/glossary/active-slot-coefficient) keeps most slots empty, which yields a block about every 20 seconds and leaves room for network delay.

Praos is secure as long as honest participants control a majority of the stake. The later variants build on it and do not replace it. [Ouroboros Genesis](/glossary/ouroboros-genesis) changes how a syncing node chooses between chains, [Ouroboros Peras](/glossary/ouroboros-peras) adds votes for faster settlement, and [Leios](/glossary/leios) adds capacity next to the Praos chain.
