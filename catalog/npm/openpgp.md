---
schema_version: 3
description: OpenPGP.js is a Javascript implementation of the OpenPGP protocol.
description_source: https://registry.npmjs.org/openpgp/latest
latest_known_version: 6.4.0
latest_known_version_source: https://registry.npmjs.org/openpgp/latest
latest_known_version_checked: 2026-12-29
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: npm/openpgp
id: "openpgp"
name: OpenPGP.js
kind: "package"
ecosystem: "npm"
vendor: "openpgpjs"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The 6.3.3 public-key algorithm enum is classical."
  sources:
    - url: "https://raw.githubusercontent.com/openpgpjs/openpgpjs/v6.3.3/src/enums.js"
      title: "raw.githubusercontent.com · enums.js"
      published: null
      accessed: "2026-12-03"
      quote: "rsaEncryptSign: 1,"
    - url: "https://github.com/openpgpjs/openpgpjs/pull/2077"
      title: "Open upstream tracker"
      published: "2026-11-14"
      accessed: "2026-12-03"
      quote: "PQC: implement ML-KEM-1024+X448 and ML-DSA-87+Ed448"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The 6.3.3 public-key algorithm enum is classical."
  sources:
    - url: "https://raw.githubusercontent.com/openpgpjs/openpgpjs/v6.3.3/src/enums.js"
      title: "raw.githubusercontent.com · enums.js"
      published: null
      accessed: "2026-12-03"
      quote: "rsaEncryptSign: 1,"
    - url: "https://github.com/openpgpjs/openpgpjs/pull/2077"
      title: "Open upstream tracker"
      published: "2026-11-14"
      accessed: "2026-12-03"
      quote: "PQC: implement ML-KEM-1024+X448 and ML-DSA-87+Ed448"
summary: "OpenPGP.js 6.3.3 lists classical public-key algorithms for encryption and signatures."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: file-encryption
scope_sources:
  - url: https://raw.githubusercontent.com/openpgpjs/openpgpjs/v6.3.3/src/enums.js
    title: raw.githubusercontent.com · enums.js
    published: null
    accessed: '2026-12-03'
    quote: 'rsaEncryptSign: 1,'
    id: key-exchange-1
  - url: https://github.com/openpgpjs/openpgpjs/pull/2077
    title: Open upstream tracker
    published: '2026-11-14'
    accessed: '2026-12-03'
    quote: 'PQC: implement ML-KEM-1024+X448 and ML-DSA-87+Ed448'
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/openpgpjs/openpgpjs/v6.3.3/src/enums.js
    title: raw.githubusercontent.com · enums.js
    published: null
    accessed: '2026-12-03'
    quote: 'rsaEncryptSign: 1,'
    id: signatures-1
  - url: https://github.com/openpgpjs/openpgpjs/pull/2077
    title: Open upstream tracker
    published: '2026-11-14'
    accessed: '2026-12-03'
    quote: 'PQC: implement ML-KEM-1024+X448 and ML-DSA-87+Ed448'
    id: signatures-2
scopes:
  - id: file-encryption
    label: OpenPGP.js file encryption and signing
    operation: file-encryption
    plane: at-rest
    applies_when: The application encrypts or signs OpenPGP data with the algorithms in OpenPGP.js 6.3.3.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - signatures-2
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: The 6.3.3 public-key algorithm enum is classical.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: local
        capability: signatures
        status: not-pq
        note: The 6.3.3 public-key algorithm enum is classical.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: npm/@openpgp/web-stream-tools
    constraint: ~0.3.0
    usage: possible
    source: https://registry.npmjs.org/openpgp/6.4.0
    basis: declared
  - target: npm/eckey-utils
    constraint: ^0.7.14
    usage: runtime
    source: https://registry.npmjs.org/openpgp/6.4.0
    basis: declared
---

OpenPGP.js 6.3.3 lists classical public-key algorithms for encryption and signatures.
