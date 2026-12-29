---
schema_version: 3
description: SAML 2.0 implementation for Node.js.
description_source: https://registry.npmjs.org/@node-saml%2Fnode-saml/latest
latest_known_version: 5.3.0
latest_known_version_source: https://registry.npmjs.org/%40node-saml%2Fnode-saml/latest
latest_known_version_checked: 2026-12-29
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: npm/@node-saml/node-saml
id: "@node-saml/node-saml"
name: "@node-saml/node-saml"
kind: "package"
ecosystem: "npm"
vendor: "node-saml"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The released XML Encryption path unwraps keys through xml-encryption and RSA schemes."
  sources:
    - url: "https://raw.githubusercontent.com/node-saml/node-saml/master/src/xml.ts"
      title: "raw.githubusercontent.com · xml.ts"
      published: null
      accessed: "2026-12-03"
      quote: "xmlenc#rsa-oaep-mgf1p"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "SAML message signing exposes its classical signature algorithm options."
  sources:
    - url: "https://raw.githubusercontent.com/node-saml/node-saml/master/src/types.ts"
      title: "raw.githubusercontent.com · types.ts"
      published: null
      accessed: "2026-12-03"
      quote: "export type SignatureAlgorithm = \"sha1\""
summary: "The reviewed SAML implementation uses classical XML encryption and signature algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: file-encryption
scope_sources:
  - url: https://raw.githubusercontent.com/node-saml/node-saml/master/src/xml.ts
    title: raw.githubusercontent.com · xml.ts
    published: null
    accessed: '2026-12-03'
    quote: xmlenc#rsa-oaep-mgf1p
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/node-saml/node-saml/master/src/types.ts
    title: raw.githubusercontent.com · types.ts
    published: null
    accessed: '2026-12-03'
    quote: export type SignatureAlgorithm = "sha1"
    id: signatures-1
scopes:
  - id: file-encryption
    label: SAML signing and assertion encryption
    operation: file-encryption
    plane: at-rest
    applies_when: The reviewed SAML implementation uses classical XML encryption and signature algorithms.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: The released XML Encryption path unwraps keys through xml-encryption and RSA schemes.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: SAML message signing exposes its classical signature algorithm options.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: npm/@types/qs
    constraint: ^6.15.1
    usage: runtime
    source: https://registry.npmjs.org/%40node-saml%2Fnode-saml/5.2.0
    basis: declared
  - target: npm/@types/xml-encryption
    constraint: ^1.2.4
    usage: runtime
    source: https://registry.npmjs.org/%40node-saml%2Fnode-saml/5.2.0
    basis: declared
  - target: npm/@types/xml2js
    constraint: ^0.4.14
    usage: runtime
    source: https://registry.npmjs.org/%40node-saml%2Fnode-saml/5.2.0
    basis: declared
  - target: npm/@xmldom/is-dom-node
    constraint: ^1.0.1
    usage: runtime
    source: https://registry.npmjs.org/%40node-saml%2Fnode-saml/5.2.0
    basis: declared
  - target: npm/@xmldom/xmldom
    constraint: ^0.8.15
    usage: runtime
    source: https://registry.npmjs.org/%40node-saml%2Fnode-saml/5.2.0
    basis: declared
  - target: npm/xml-crypto
    constraint: ^6.4.0
    usage: runtime
    source: https://registry.npmjs.org/%40node-saml%2Fnode-saml/5.2.0
    basis: declared
  - target: npm/xml-encryption
    constraint: ^3.1.0
    usage: runtime
    source: https://registry.npmjs.org/%40node-saml%2Fnode-saml/5.2.0
    basis: declared
  - target: npm/xml2js
    constraint: ^0.6.2
    usage: runtime
    source: https://registry.npmjs.org/%40node-saml%2Fnode-saml/5.2.0
    basis: declared
  - target: npm/xmlbuilder
    constraint: ^15.1.1
    usage: runtime
    source: https://registry.npmjs.org/%40node-saml%2Fnode-saml/5.2.0
    basis: declared
  - target: npm/xpath
    constraint: ^0.0.35
    usage: runtime
    source: https://registry.npmjs.org/%40node-saml%2Fnode-saml/5.2.0
    basis: declared
---

The reviewed SAML implementation uses classical XML encryption and signature algorithms.
