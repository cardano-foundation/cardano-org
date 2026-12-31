---
title: Native Script
slug: native-script
short: A simple script that the ledger evaluates directly, without Plutus. It can require signatures, combine conditions with all, any, or at-least-N rules, and add time locks.
category: smart-contracts
aliases: ["Simple Script", "Multisig Script", "Timelock Script"]
mentalModel: "A checklist, not a program. The ledger ticks off who signed and what time it is, and the transaction passes only if the checklist is satisfied."
related: [policy-id, native-token, smart-contract, validator, plutus, collateral, shelley, allegra]
sources:
  - title: "Simple scripts (Cardano Developer Portal)"
    url: "https://developers.cardano.org/docs/learn/cardano-cli/simple-scripts/"
---

Native scripts are Cardano's original scripting language, older and much smaller than [Plutus](/glossary/plutus). A native script is a tree of conditions that the ledger itself checks: a signature from a given key, `all` or `any` of a list of sub-scripts, `atLeast` N of them, and time conditions that make the script valid only `before` or `after` a given slot. The [simple script language](https://developers.cardano.org/docs/learn/cardano-cli/simple-scripts/) arrived with the Shelley era for multi-signature addresses, and the Allegra era added the time conditions.

Two uses are common. A shared wallet is a script address that needs, for example, two of three key holders to sign before funds can move. A minting policy for [native tokens](/glossary/native-token) is often a native script too. One that requires the issuer's signature and expires at a set slot guarantees that no more tokens can be minted after the deadline, and its hash is the token's [policy ID](/glossary/policy-id).

Native scripts cannot read a datum or a redeemer and cannot express arbitrary logic, which is the job of a [validator](/glossary/validator). In return they are cheap and predictable. The ledger checks them in the first phase of validation together with the signatures, so they need no [collateral](/glossary/collateral) and no execution budget.
