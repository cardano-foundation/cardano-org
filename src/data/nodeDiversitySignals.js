// Dated block producer signal snapshots used by the Node Diversity microsite.
// Header identifiers are voluntary and self-reported. These counts do not
// measure installed nodes, relay adoption, or stake share.
// Maintenance rules: src/components/NodeDiversity/README.md.

// These same-origin routes are proxied by Netlify in production. KleioScan's
// API deliberately does not enable browser CORS, so calling it directly from
// cardano.org would leave every visitor on the fallback snapshot.
export const KLEIO_API = "/api/node-diversity/kleio";
export const KLEIO_PUBLIC_API = "https://kleioscan.com/api";
export const CIP0203_REGISTRY_URL = "/api/node-diversity/cip0203";

// Used immediately during rendering and whenever the live registry cannot be
// reached. The current registry is still requested so newly registered IDs can
// appear without a cardano.org release.
export const CIP0203_REGISTRY_FALLBACK = [
  { id: 65, name: "Amaru", repository: "https://github.com/pragma-org/amaru" },
  { id: 66, name: "Tonic", repository: "https://github.com/mmahut/tonic" },
  { id: 67, name: "Bean", repository: "https://github.com/zw3rk/bean" },
  { id: 69, name: "Dingo", repository: "https://github.com/blinklabs-io/dingo" },
  { id: 73, name: "Scarab", repository: "https://github.com/KD5UJC-XYZ/scarab" },
  { id: 79, name: "TSUNAGI", repository: "https://github.com/cryptoleo79/tsunagi-preview" },
];
export const NODE_DIVERSITY_SIGNALS = [
  {
    id: "mainnet",
    epoch: 673,
    total: 21254,
    startTime: "2026-12-10T21:44:51Z",
    endTime: "2026-12-15T21:44:51Z",
    groups: [
      { id: "cardano-node", count: 21084, legacy: true },
      { id: "amaru", count: 161, implId: 65 },
      { id: "dingo", count: 8, implId: 69 },
      { id: "tonic", name: "Tonic", count: 1, implId: 66 },
    ],
  },
  {
    id: "preview",
    epoch: 1493,
    total: 3875,
    startTime: "2026-11-26T00:00:00Z",
    endTime: "2026-11-27T00:00:00Z",
    startHeight: 4894588,
    endHeight: 4898462,
    groups: [
      {
        id: "cardano-node",
        count: 3599,
        legacy: true,
        exampleBlock: 4898461,
        href: "https://dingo.preview.blinklabs.cloud/api/v0/blocks/08a69d7264f02f819f241fa4e84a20e35500c6674e83f5b963a8d28211359918",
      },
      {
        id: "amaru",
        count: 179,
        implId: 65,
        exampleBlock: 4898436,
        href: "https://dingo.preview.blinklabs.cloud/api/v0/blocks/cb7249ba4c63633c30c6994101996c98f05a52b1176b0c23f243c32366c5bcaf",
      },
      {
        id: "dingo",
        count: 65,
        implId: 69,
        exampleBlock: 4898462,
        href: "https://dingo.preview.blinklabs.cloud/api/v0/blocks/1eeff596e919f19bbde5066adc29716ef322339bc216a2027ae0fb7361e289ab",
      },
      {
        id: "bean",
        count: 32,
        implId: 67,
        exampleBlock: 4898372,
        href: "https://dingo.preview.blinklabs.cloud/api/v0/blocks/1c1e8e665b70dacebbd8e8dc139f34cc2f88d6961e512e6a30fa85c1b056f2cf",
      },
    ],
  },
  {
    id: "preprod",
    epoch: 327,
    total: 19509,
    startTime: "2026-11-22T00:00:00Z",
    endTime: "2026-11-27T00:00:00Z",
    crossChecked: true,
    groups: [
      {
        id: "cardano-node",
        count: 17940,
        legacy: true,
        exampleBlock: 5444508,
        href: "https://dingo.preprod.blinklabs.cloud/api/v0/blocks/287679a51b8542163e901e808006e55225d480245e58dc84688fa5521e61f497",
      },
      {
        id: "amaru",
        count: 1175,
        implId: 65,
        exampleBlock: 5444505,
        href: "https://dingo.preprod.blinklabs.cloud/api/v0/blocks/727fdc2d886a56abbe1b15d0abd0668bde4b906e12c5e28aa98da66ea1be58db",
      },
      {
        id: "bean",
        count: 270,
        implId: 67,
        exampleBlock: 5444507,
        href: "https://dingo.preprod.blinklabs.cloud/api/v0/blocks/d7034d19af5105008f24b685ba598decb8ed726470efddc6fc1a826e67d77da0",
      },
      {
        id: "dingo",
        count: 113,
        implId: 69,
        exampleBlock: 5443781,
        href: "https://dingo.preprod.blinklabs.cloud/api/v0/blocks/442a710c5f2419129f70b8e652a410ea8da0222eb4b4a1304432bbb80b238e9c",
      },
      {
        id: "gerolamo",
        count: 11,
        implId: 42,
        exampleBlock: 5443917,
        href: "https://dingo.preprod.blinklabs.cloud/api/v0/blocks/0d1cbbb67c4d154459f297b043bc8adf694eb1cd5d2a7ef13062d6ffd4e7a214",
      },
    ],
  },
  {
    id: "musashi",
    epoch: 163,
    total: 1027,
    startTime: "2026-11-27T18:00:00Z",
    endTime: "2026-11-28T00:00:00Z",
    startHeight: 156869,
    endHeight: 157895,
    leiosScope: true,
    groups: [
      {
        id: "cardano-node",
        count: 900,
        legacy: true,
        exampleBlock: 157895,
        href: "https://dingo.musashi.blinklabs.cloud/api/v0/blocks/5a69c05f949c7e1659bda5c6b4abf56fb575de4a60da274a707c06d7d908bba0",
      },
      {
        id: "bean",
        count: 117,
        implId: 67,
        exampleBlock: 157876,
        href: "https://dingo.musashi.blinklabs.cloud/api/v0/blocks/083d0c4cf510b2387c0c8cb6c557bf6f539b576c090358a3a3e2a38ad0a989c7",
      },
      {
        id: "dingo",
        count: 10,
        implId: 69,
        exampleBlock: 157845,
        href: "https://dingo.musashi.blinklabs.cloud/api/v0/blocks/0e80dbf9de5b1c42c47415db318e79806d0b5b0269b219f50376c4db5da77953",
      },
    ],
  },
];
