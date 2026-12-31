---
title: Valentine
slug: valentine
short: The intra-era hard fork on February 14, 2023 (protocol version 8) that added built-in functions for verifying ECDSA and Schnorr signatures over the secp256k1 curve.
category: network
link: /roadmap#protocol-version-8
aliases: ["Valentine Hard Fork", "SECP Upgrade", "Protocol Version 8"]
related: [hard-fork, vasil, chang, plutus-core, plutus, validator, bridge]
sources:
  - title: "CIP-49: ECDSA and Schnorr signatures in Plutus Core"
    url: "https://cips.cardano.org/cip/CIP-0049"
---

The [hard fork](/glossary/hard-fork) enacted on February 14, 2023, at the start of epoch 394, and named for the day it took effect. It raised the protocol version to 8 within the Babbage era, so it opened no new ledger era.

Its one feature is cryptographic. [CIP-49](https://cips.cardano.org/cip/CIP-0049) added two builtins to [Plutus Core](/glossary/plutus-core) that verify ECDSA and Schnorr signatures over the secp256k1 curve, the curve used by Bitcoin and many other blockchains. Cardano's own signatures use a different curve, so before Valentine a script that had to check such a signature needed to implement the mathematics itself at a high execution cost.

With the builtins a [validator](/glossary/validator) can directly check a signature that was produced on another chain. That makes [bridges](/glossary/bridge) and other cross-chain applications cheaper to run and simpler to build. Schnorr verification also covers compatible multi-signature and threshold schemes.
