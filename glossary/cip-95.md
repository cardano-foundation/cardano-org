---
title: CIP-95
slug: cip-95
short: The extension of the CIP-30 wallet connector for the Conway era. It lets governance DApps read a wallet's DRep key and stake keys and ask the wallet to sign governance transactions and votes.
category: wallets
aliases: ["Web-Wallet Bridge, Conway ledger era", "Governance Wallet Connector"]
related: [cip-30, cip-105, cip-129, cip-1694, drep, wallet, dapp, conway-era, governance-tools]
sources:
  - title: "CIP-95: Web-Wallet Bridge, Conway ledger era"
    url: "https://github.com/cardano-foundation/CIPs/tree/master/CIP-0095"
---

CIP-95 extends [CIP-30](/glossary/cip-30), the interface between a web page and a wallet, with what [CIP-1694](/glossary/cip-1694) governance needs. CIP-30 was written before the Conway era and has no way to expose governance keys or to sign the new certificates and votes. CIP-95 does not change CIP-30 itself. It defines an extension that a DApp requests when it connects to the wallet.

The extension adds `getPubDRepKey` for the wallet's [DRep](/glossary/drep) key, plus `getRegisteredPubStakeKeys` and `getUnregisteredPubStakeKeys` for the stake keys that can delegate voting power. It also widens `signTx` so that the wallet can inspect and sign Conway-era transactions such as DRep registrations, vote delegations, votes, and governance actions, and it adds a `signData` variant that signs with the DRep key. As with CIP-30, the private keys never leave the wallet.

[CIP-95](https://github.com/cardano-foundation/CIPs/tree/master/CIP-0095) has the status Active, and its listed implementors include Eternl, Lace, Typhon, VESPR, and Yoroi. Governance tools rely on it so that ada holders can delegate to a DRep, and DReps can vote, from the wallet they already use. The keys it exposes are derived as specified in [CIP-105](/glossary/cip-105).
