---
schema_version: 3
description: SSH2 client and server modules written in pure JavaScript for node.js.
description_source: https://registry.npmjs.org/ssh2/latest
latest_known_version: 2.0.0
latest_known_version_source: https://registry.npmjs.org/ssh2/latest
latest_known_version_checked: 2026-12-19
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: npm/ssh2
id: "ssh2"
name: ssh2 (npm)
kind: "package"
ecosystem: "npm"
vendor: "mscdex"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The v1.17.0 key exchange list is classical and ML-KEM is tracked in PR 1471."
  sources:
    - url: "https://raw.githubusercontent.com/mscdex/ssh2/v1.17.0/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "Key exchange algorithms."
    - url: "https://github.com/mscdex/ssh2/pull/1471"
      title: "Open upstream tracker"
      published: "2025-10-29"
      accessed: "2026-12-03"
      quote: "add mlkem768x25519-sha256 key exchange support"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "Version 1.17.0 lists classical SSH host key types."
  sources:
    - url: "https://raw.githubusercontent.com/mscdex/ssh2/v1.17.0/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "Server host key formats."
summary: "The ssh2 1.17.0 release lists classical SSH key exchange algorithms and server host key formats."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: ssh
scope_sources:
  - url: https://raw.githubusercontent.com/mscdex/ssh2/v1.17.0/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: Key exchange algorithms.
    id: key-exchange-1
  - url: https://github.com/mscdex/ssh2/pull/1471
    title: Open upstream tracker
    published: '2025-10-29'
    accessed: '2026-12-03'
    quote: add mlkem768x25519-sha256 key exchange support
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/mscdex/ssh2/v1.17.0/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: Server host key formats.
    id: signatures-1
scopes:
  - id: ssh
    label: ssh2 client and server SSH transport
    operation: ssh
    plane: data
    applies_when: A client or server uses the key exchange and host key algorithms documented for ssh2 1.17.0.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: not-pq
        note: The v1.17.0 key exchange list is classical and ML-KEM is tracked in PR 1471.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: client
        capability: signatures
        status: not-pq
        note: Version 1.17.0 lists classical SSH host key types.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
      - role: server
        capability: key_exchange
        status: not-pq
        note: The v1.17.0 key exchange list is classical and ML-KEM is tracked in PR 1471.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: server
        capability: signatures
        status: not-pq
        note: Version 1.17.0 lists classical SSH host key types.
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
  - target: npm/asn1
    constraint: ^0.2.6
    usage: runtime
    source: https://registry.npmjs.org/ssh2/2.0.0
    basis: declared
  - target: npm/bcrypt-pbkdf
    constraint: ^1.0.2
    usage: runtime
    source: https://registry.npmjs.org/ssh2/2.0.0
    basis: declared
  - target: npm/cpu-features
    constraint: ~0.0.10
    usage: possible
    source: https://registry.npmjs.org/ssh2/2.0.0
    basis: declared
  - target: npm/nan
    constraint: ^2.30.0
    usage: possible
    source: https://registry.npmjs.org/ssh2/2.0.0
    basis: declared
---

The ssh2 1.17.0 release lists classical SSH key exchange algorithms and server host key formats.
