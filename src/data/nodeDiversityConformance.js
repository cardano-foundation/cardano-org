// Verified fallback used only when the current conformance catalog cannot be loaded.
// Keep this shape aligned with normalizeCatalog() in ConformanceResults.
// Maintenance rules: src/components/NodeDiversity/README.md.
export const NODE_DIVERSITY_CONFORMANCE_SNAPSHOT = {
  "date": "2026-12-10T21:56:22+00:00",
  "scenarios": [
    {
      "id": "cbor-decoding",
      "title": "CBOR decoding",
      "kind": "functional",
      "path": "scenarios/cbor-decoding/"
    },
    {
      "id": "ledger-rules",
      "title": "Ledger Rules",
      "kind": "functional",
      "path": "scenarios/ledger-rules/"
    },
    {
      "id": "uplc-conformance",
      "title": "UPLC functional tests",
      "kind": "functional",
      "path": "scenarios/uplc-conformance/"
    },
    {
      "id": "uplc-turbo",
      "title": "UPLC benchmarks",
      "kind": "non-functional",
      "path": "scenarios/uplc-turbo/"
    }
  ],
  "nodes": [
    {
      "id": "amaru",
      "name": "Amaru",
      "language": "Rust",
      "repository": "https://github.com/pragma-org/amaru",
      "website": "https://amaru.global",
      "scores": {
        "cbor-decoding": {
          "passed": 50644,
          "total": 50644,
          "outdated": false,
          "configured": true
        },
        "ledger-rules": {
          "passed": 368,
          "total": 368,
          "outdated": true,
          "configured": true
        },
        "uplc-conformance": {
          "passed": 1064,
          "total": 1064,
          "outdated": false,
          "configured": true
        },
        "uplc-turbo": {
          "passed": 3997,
          "total": 3997,
          "outdated": false,
          "configured": true
        }
      }
    },
    {
      "id": "cardano-bean",
      "name": "Bean",
      "language": "Java",
      "repository": "https://github.com/zw3rk/bean",
      "website": "https://bean.zw3rk.com",
      "scores": {
        "cbor-decoding": {
          "passed": 43434,
          "total": 43434,
          "outdated": true,
          "configured": true
        },
        "ledger-rules": {
          "passed": 368,
          "total": 368,
          "outdated": true,
          "configured": true
        },
        "uplc-conformance": {
          "passed": 1064,
          "total": 1064,
          "outdated": false,
          "configured": true
        },
        "uplc-turbo": {
          "passed": 3997,
          "total": 3997,
          "outdated": false,
          "configured": true
        }
      }
    },
    {
      "id": "yano",
      "name": "Yano",
      "language": "Java",
      "repository": "https://github.com/bloxbean/yano",
      "website": "https://getyano.dev",
      "scores": {
        "cbor-decoding": {
          "passed": 43369,
          "total": 43434,
          "outdated": true,
          "configured": true
        },
        "ledger-rules": {
          "passed": 368,
          "total": 368,
          "outdated": true,
          "configured": true
        },
        "uplc-conformance": {
          "passed": 1064,
          "total": 1064,
          "outdated": false,
          "configured": true
        },
        "uplc-turbo": {
          "passed": 3996,
          "total": 3997,
          "outdated": false,
          "configured": true
        }
      }
    },
    {
      "id": "scarab",
      "name": "Scarab",
      "language": "Scala",
      "repository": "https://github.com/KD5UJC-XYZ/scarab",
      "website": null,
      "scores": {
        "cbor-decoding": {
          "passed": 43313,
          "total": 43434,
          "outdated": true,
          "configured": true
        },
        "ledger-rules": {
          "passed": 368,
          "total": 368,
          "outdated": true,
          "configured": true
        },
        "uplc-conformance": {
          "passed": 1063,
          "total": 1064,
          "outdated": false,
          "configured": true
        },
        "uplc-turbo": {
          "passed": 3995,
          "total": 3997,
          "outdated": false,
          "configured": true
        }
      }
    },
    {
      "id": "cardano-node",
      "name": "Cardano node",
      "language": "Haskell",
      "repository": "https://github.com/IntersectMBO/cardano-ledger",
      "website": "https://cardano.org/",
      "scores": {
        "cbor-decoding": {
          "passed": 43434,
          "total": 43434,
          "outdated": true,
          "configured": true
        },
        "ledger-rules": {
          "passed": 368,
          "total": 368,
          "outdated": true,
          "configured": true
        },
        "uplc-conformance": {
          "passed": 1064,
          "total": 1064,
          "outdated": false,
          "configured": true
        },
        "uplc-turbo": {
          "passed": 3957,
          "total": 3997,
          "outdated": false,
          "configured": true
        }
      }
    },
    {
      "id": "dingo",
      "name": "Dingo",
      "language": "Go",
      "repository": "https://github.com/blinklabs-io/dingo",
      "website": "https://docs.blinklabs.io/guides/dingo/001-dingo/",
      "scores": {
        "cbor-decoding": {
          "passed": 43174,
          "total": 43434,
          "outdated": true,
          "configured": true
        },
        "ledger-rules": {
          "passed": 316,
          "total": 368,
          "outdated": true,
          "configured": true
        },
        "uplc-conformance": {
          "passed": 1064,
          "total": 1064,
          "outdated": false,
          "configured": true
        },
        "uplc-turbo": {
          "passed": 3996,
          "total": 3997,
          "outdated": false,
          "configured": true
        }
      }
    },
    {
      "id": "turbo",
      "name": "Turbo",
      "language": "C++",
      "repository": "https://github.com/r2rationality/turbocardano",
      "website": "https://github.com/r2rationality/turbocardano",
      "scores": {
        "cbor-decoding": {
          "passed": 49820,
          "total": 50644,
          "outdated": false,
          "configured": true
        },
        "ledger-rules": {
          "passed": 0,
          "total": 0,
          "outdated": true,
          "configured": false
        },
        "uplc-conformance": {
          "passed": 1063,
          "total": 1064,
          "outdated": false,
          "configured": true
        },
        "uplc-turbo": {
          "passed": 0,
          "total": 0,
          "outdated": false,
          "configured": false
        }
      }
    }
  ]
};
