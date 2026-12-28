---
schema_version: 3
description: This extension adds the X-Wing key encapsulation mechanism to HPKE.
description_source: https://registry.npmjs.org/@hpke%2Fhybridkem-x-wing/latest
latest_known_version: 0.7.1
latest_known_version_source: https://registry.npmjs.org/@hpke%2Fhybridkem-x-wing/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: npm/@hpke/hybridkem-x-wing
id: "@hpke/hybridkem-x-wing"
name: "@hpke/hybridkem-x-wing"
kind: "package"
ecosystem: "npm"
vendor: "dajiaji"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  requires: [api-call, preview]
  since_version: "0.1.0"
  algorithm: "X-Wing"
  note: "Install the extension and select X-Wing explicitly. Later versions track revisions of the wire format."
  sources:
    - url: "https://registry.npmjs.org/@hpke%2fhybridkem-x-wing"
      title: "registry.npmjs.org · @hpke%2fhybridkem-x-wing"
      published: null
      accessed: "2026-12-03"
      quote: "general-purpose hybrid post-quantum KEM."
    - url: "https://raw.githubusercontent.com/dajiaji/hpke-js/abc6c39399e50d7d99c4b5b2feb2f0e0cf0632b3/packages/hybridkem-x-wing/README.md"
      title: "HPKE X-Wing cipher suite example"
      published: null
      accessed: "2026-12-28"
      quote: "kem: new XWing(),"
    - url: "https://raw.githubusercontent.com/dajiaji/hpke-js/a5720a2a0b7b2eee081cf14683262c2d4d8b949d/README.md"
      title: "HPKE experimental X-Wing extension"
      published: null
      accessed: "2026-12-28"
      quote: "**EXPERIMENTAL AND NOT STANDARDIZED**<br/>The HPKE module extension for [X-Wing: general-purpose hybrid post-quantum KEM]"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://registry.npmjs.org/@hpke%2Fhybridkem-x-wing/latest"
      title: "npm publisher metadata for @hpke/hybridkem-x-wing"
      published: null
      accessed: "2026-12-03"
      quote: "A Hybrid Public Key Encryption (HPKE) module extension for X-Wing: general-purpose hybrid post-quantum KEM."
summary: "Install and select the X-Wing KEM explicitly."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: kem
scope_sources:
  - url: https://registry.npmjs.org/@hpke%2fhybridkem-x-wing
    title: registry.npmjs.org · @hpke%2fhybridkem-x-wing
    published: null
    accessed: '2026-12-03'
    quote: general-purpose hybrid post-quantum KEM.
    id: key-exchange-1
  - url: https://registry.npmjs.org/@hpke%2Fhybridkem-x-wing/latest
    title: npm publisher metadata for @hpke/hybridkem-x-wing
    published: null
    accessed: '2026-12-03'
    quote: 'A Hybrid Public Key Encryption (HPKE) module extension for X-Wing: general-purpose hybrid post-quantum KEM.'
    id: signatures-1
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/dajiaji/hpke-js/abc6c39399e50d7d99c4b5b2feb2f0e0cf0632b3/packages/hybridkem-x-wing/README.md"
    title: "HPKE X-Wing cipher suite example"
    published: null
    accessed: "2026-12-28"
    quote: "kem: new XWing(),"
  - id: "key-exchange-setup-2"
    url: "https://raw.githubusercontent.com/dajiaji/hpke-js/a5720a2a0b7b2eee081cf14683262c2d4d8b949d/README.md"
    title: "HPKE experimental X-Wing extension"
    published: null
    accessed: "2026-12-28"
    quote: "**EXPERIMENTAL AND NOT STANDARDIZED**<br/>The HPKE module extension for [X-Wing: general-purpose hybrid post-quantum KEM]"
scopes:
  - id: kem
    label: HPKE key establishment API
    operation: kem
    plane: data
    applies_when: Install and select the X-Wing KEM explicitly.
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
        note: Install the extension and select X-Wing explicitly. Later versions track revisions of the wire format.
        basis: primary
        since_version: 0.1.0
        algorithm: X-Wing
        source_refs:
          - key-exchange-1
          - key-exchange-setup
          - key-exchange-setup-2
      - role: local
        capability: signatures
        status: not-applicable
        note: Install and select the X-Wing KEM explicitly.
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
  - target: npm/@hpke/common
    constraint: ^1.13.0
    usage: runtime
    source: https://registry.npmjs.org/%40hpke%2Fhybridkem-x-wing/0.7.1
    basis: declared
  - target: npm/mlkem
    constraint: ^2.7.0
    usage: runtime
    source: https://registry.npmjs.org/%40hpke%2Fhybridkem-x-wing/0.7.1
    basis: declared
---

Install and select the X-Wing KEM explicitly.
