---
schema_version: 3
description: A Hybrid Public Key Encryption (HPKE) module for various JavaScript runtimes.
description_source: https://registry.npmjs.org/hpke-js/latest
latest_known_version: 1.8.1
latest_known_version_source: https://registry.npmjs.org/hpke-js/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: npm/hpke-js
id: "hpke-js"
name: "hpke-js"
kind: "package"
ecosystem: "npm"
vendor: "dajiaji"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  requires: [api-call, preview]
  since_version: null
  algorithm: "ML-KEM and X-Wing"
  note: "Install the corresponding HPKE KEM extension and choose its cipher suite."
  sources:
    - url: "https://raw.githubusercontent.com/dajiaji/hpke-js/main/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "ML-KEM-768"
    - url: "https://raw.githubusercontent.com/dajiaji/hpke-js/496c30baf48db70938049e44006ceb17eb49913a/packages/hybridkem-x-wing/README.md"
      title: "hpke-js project X-Wing extension example"
      published: null
      accessed: "2026-12-28"
      quote: "kem: new XWing(),"
    - url: "https://raw.githubusercontent.com/dajiaji/hpke-js/496c30baf48db70938049e44006ceb17eb49913a/README.md"
      title: "hpke-js experimental ML-KEM extension"
      published: null
      accessed: "2026-12-28"
      quote: "**EXPERIMENTAL AND NOT STANDARDIZED**<br/>The HPKE module extension for [ML-KEM]"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://registry.npmjs.org/hpke-js/latest"
      title: "npm publisher metadata for hpke-js"
      published: null
      accessed: "2026-12-03"
      quote: "A Hybrid Public Key Encryption (HPKE) module for various JavaScript runtimes"
summary: "Select the ML-KEM or X-Wing extension explicitly and use a compatible Base or PSK cipher suite."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: kem
scope_sources:
  - url: https://raw.githubusercontent.com/dajiaji/hpke-js/main/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: ML-KEM-768
    id: key-exchange-1
  - url: https://registry.npmjs.org/hpke-js/latest
    title: npm publisher metadata for hpke-js
    published: null
    accessed: '2026-12-03'
    quote: A Hybrid Public Key Encryption (HPKE) module for various JavaScript runtimes
    id: signatures-1
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/dajiaji/hpke-js/496c30baf48db70938049e44006ceb17eb49913a/packages/hybridkem-x-wing/README.md"
    title: "hpke-js project X-Wing extension example"
    published: null
    accessed: "2026-12-28"
    quote: "kem: new XWing(),"
  - id: "key-exchange-setup-2"
    url: "https://raw.githubusercontent.com/dajiaji/hpke-js/496c30baf48db70938049e44006ceb17eb49913a/README.md"
    title: "hpke-js experimental ML-KEM extension"
    published: null
    accessed: "2026-12-28"
    quote: "**EXPERIMENTAL AND NOT STANDARDIZED**<br/>The HPKE module extension for [ML-KEM]"
scopes:
  - id: kem
    label: HPKE key establishment API
    operation: kem
    plane: data
    applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: Install the corresponding HPKE KEM extension and choose its cipher suite.
        basis: primary
        since_version: null
        algorithm: ML-KEM and X-Wing
        source_refs:
          - key-exchange-1
          - key-exchange-setup
          - key-exchange-setup-2
      - role: local
        capability: signatures
        status: not-applicable
        note: Check the recorded algorithm, minimum version and provider for the feature you use.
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
  - target: npm/@hpke/chacha20poly1305
    constraint: ^1.8.0
    usage: runtime
    source: https://registry.npmjs.org/hpke-js/1.8.1
    basis: declared
  - target: npm/@hpke/common
    constraint: ^1.13.0
    usage: runtime
    source: https://registry.npmjs.org/hpke-js/1.8.1
    basis: declared
  - target: npm/@hpke/core
    constraint: ^1.10.1
    usage: runtime
    source: https://registry.npmjs.org/hpke-js/1.8.1
    basis: declared
  - target: npm/@hpke/dhkem-x25519
    constraint: ^1.8.1
    usage: runtime
    source: https://registry.npmjs.org/hpke-js/1.8.1
    basis: declared
  - target: npm/@hpke/dhkem-x448
    constraint: ^1.8.1
    usage: runtime
    source: https://registry.npmjs.org/hpke-js/1.8.1
    basis: declared
---

Select the ML-KEM or X-Wing extension explicitly and use a compatible Base or PSK cipher suite.
