---
title: Ouroboros Peras
slug: ouroboros-peras
short: A planned Ouroboros extension in which committees of stake pools vote on recent blocks, so that transactions settle in about two minutes. It is specified in CIP-140 and planned for the second phase of the Dijkstra hard fork.
category: consensus
aliases: ["Peras"]
related: [ouroboros, ouroboros-praos, ouroboros-genesis, leios, dijkstra, stake-pool, rollback, hard-fork-initiation]
sources:
  - title: "CIP-140: Ouroboros Peras, Faster Settlement"
    url: "https://cips.cardano.org/cip/CIP-0140"
  - title: "Hard Fork Working Group minutes, August 11, 2026"
    url: "https://cardanoupgrades.docs.intersectmbo.org/general/hard-fork-working-group-meeting-minutes/11th-august-2026"
---

Ouroboros Peras adds fast settlement to [Ouroboros Praos](/glossary/ouroboros-praos). Under Praos a transaction becomes safer with every block built on top of it, and a cautious recipient waits for many blocks. [CIP-140](https://cips.cardano.org/cip/CIP-0140) notes that some exchanges wait about ten minutes. For realistic parameters, Peras aims to show after about two minutes whether a block is settled or has been [rolled back](/glossary/rollback).

Slots are grouped into voting rounds. In each round a committee of stake pools is selected by sortition, and its members vote for a recent block on the chain they prefer. When more than three quarters of the committee vote for the same block, the votes form a certificate. A certified block gives its chain extra weight in chain selection, so replacing it takes far more than building a slightly longer fork. Blocks, slot leadership, and the structure of the chain stay as they are in Praos.

If a round does not reach a quorum, voting pauses for a cool-down period and the chain keeps running with the guarantees of Praos. Fast settlement holds while an adversary controls less than a quarter of the stake, and the Praos guarantees remain beyond that.

CIP-140 has the status Proposed. Peras is planned for the second phase of the [Dijkstra](/glossary/dijkstra) hard fork, an intra-era upgrade that the [Hard Fork Working Group](https://cardanoupgrades.docs.intersectmbo.org/general/hard-fork-working-group-meeting-minutes/11th-august-2026) targets for 2027. Like every hard fork, it needs a ratified [hard fork initiation action](/glossary/hard-fork-initiation).
