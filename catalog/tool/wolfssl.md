---
schema_version: 3
description: wolfSSL is a TLS library used in embedded systems and other applications.
description_source: https://github.com/wolfSSL/wolfssl
latest_known_version: v5.9.6-stable
latest_known_version_source: https://github.com/wolfSSL/wolfssl/releases.atom
latest_known_version_checked: 2026-12-19
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "wolfssl"
name: "wolfSSL"
kind: "software"
ecosystem: "tool"
vendor: "wolfSSL"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "SecP256r1MLKEM768 or X25519MLKEM768"
  note: "Current client sends P-256 hybrid by default or X25519 hybrid in Curve25519 builds."
  sources:
    - url: "https://www.wolfssl.com/documentation/manuals/wolfssl/appendix09.html"
      title: "I. Experimenting with Post-Quantum Cryptography - wolfSSL Manual"
      published: null
      accessed: "2026-12-03"
      quote: "By default a wolfSSL client already sends a PQ/T hybrid key share"
signatures:
  status: "pq-opt-in"
  requires: [flag]
  since_version: null
  algorithm: "ML-DSA, SLH-DSA, LMS, XMSS"
  note: "Select the required build options."
  sources:
    - url: "https://www.wolfssl.com/documentation/manuals/wolfssl/appendix09.html"
      title: "I. Experimenting with Post-Quantum Cryptography - wolfSSL Manual"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA, SLH-DSA, LMS and XMSS are off by default."
    - url: "https://raw.githubusercontent.com/wolfSSL/wolfssl/v5.9.6-stable/configure.ac"
      title: "wolfSSL 5.9.6 ML-DSA configure switch"
      published: null
      accessed: "2026-12-28"
      quote: "[--enable-mldsa],[Enable ML-DSA/Dilithium (default: disabled)]"
summary: "Check the configure options used for the embedded build."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://www.wolfssl.com/documentation/manuals/wolfssl/appendix09.html
    title: I. Experimenting with Post-Quantum Cryptography - wolfSSL Manual
    published: null
    accessed: '2026-12-03'
    quote: By default a wolfSSL client already sends a PQ/T hybrid key share
    id: key-exchange-1
  - url: https://www.wolfssl.com/documentation/manuals/wolfssl/appendix09.html
    title: I. Experimenting with Post-Quantum Cryptography - wolfSSL Manual
    published: null
    accessed: '2026-12-03'
    quote: ML-DSA, SLH-DSA, LMS and XMSS are off by default.
    id: signatures-1
scopes:
  - id: tls
    label: wolfSSL stock TLS client offer
    operation: tls
    plane: data
    applies_when: The documented wolfSSL build and its stock TLS client settings.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: The stock documented client offers a hybrid key share. Server support depends on the build and configured group selection.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: server
        capability: key_exchange
        status: needs-info
        note: The stock documented client offers a hybrid key share. Server support depends on the build and configured group selection.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies: []
---

Check the configure options used for the embedded build.
