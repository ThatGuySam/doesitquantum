---
schema_version: 3
description: The XRP Ledger is a blockchain that uses signed transactions to transfer assets.
description_source: https://xrpl.org/docs/concepts/accounts/cryptographic-keys#signing-algorithms
latest_known_version: 3.5.0
latest_known_version_source: https://api.github.com/repos/XRPLF/rippled/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "xrp-ledger"
name: "XRP Ledger"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "XRP Ledger documents Ed25519 and secp256k1 ECDSA for transaction authorization."
last_verified: "2026-12-09"
confidence: "primary"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This field covers the ledger itself. Peer transport is outside the rating."
  sources: []
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "Ed25519 and ECDSA (secp256k1)"
  note: "The default varies by client. Ripple's roadmap targets a transition to post-quantum signatures by 2028. The signing schemes in the current mainnet documentation are elliptic-curve schemes."
  sources:
    - url: "https://xrpl.org/docs/concepts/accounts/cryptographic-keys#signing-algorithms"
      title: "XRP Ledger: Cryptographic Keys"
      published: null
      accessed: "2026-12-03"
      quote: "Many client libraries (such as xrpl.js) use Ed25519 as the default cryptographic algorithm"
    - url: "https://ripple.com/insights/post-quantum-readiness-on-the-xrp-ledger/"
      title: "Ripple: Post-Quantum Readiness on the XRP Ledger"
      published: null
      accessed: "2026-12-03"
      quote: "Full transition for PQ signatures (targeting 2028)"
headline_scope: transaction-signing
scope_sources:
  - url: https://xrpl.org/docs/concepts/accounts/cryptographic-keys#signing-algorithms
    title: "XRP Ledger: Cryptographic Keys"
    published: null
    accessed: 2026-12-03
    quote: Many client libraries (such as xrpl.js) use Ed25519 as the default cryptographic algorithm
    id: signatures-1
  - url: https://ripple.com/insights/post-quantum-readiness-on-the-xrp-ledger/
    title: "Ripple: Post-Quantum Readiness on the XRP Ledger"
    published: null
    accessed: 2026-12-03
    quote: Full transition for PQ signatures (targeting 2028)
    id: signatures-2
  - url: https://raw.githubusercontent.com/XRPLF/rippled/3.5.0/src/xrpld/overlay/detail/ConnectAttempt.cpp
    title: rippled outbound peer connection
    published: null
    accessed: 2026-12-10
    quote: boost::asio::ssl::stream_base::client
    id: mainnet-transport-1
scopes:
  - id: transaction-signing
    label: XRP Ledger transaction signing
    operation: transaction-signing
    plane: data
    applies_when: The documented transaction authorization or verification operation named in this scope. Node transport and other signature paths are separate.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - signatures-1
      - signatures-2
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: The default varies by client. Ripple's roadmap targets a transition to post-quantum signatures by 2028. The signing schemes in the current mainnet documentation are elliptic-curve schemes.
        basis: primary
        since_version: null
        algorithm: Ed25519 and ECDSA (secp256k1)
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: mainnet-transport
    label: rippled outbound overlay peer transport
    operation: node-transport
    plane: data
    applies_when: A mainnet rippled node connecting to another rippled peer.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - mainnet-transport-1
    claims:
      - role: peer
        capability: key_exchange
        status: needs-info
        note: The implementation starts a TLS client handshake on the outbound peer leg. The negotiated key agreement group depends on the builds and peer settings and remains unresolved.
        basis: primary
        since_version: null
        algorithm: TLS
        source_refs:
          - mainnet-transport-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# XRP Ledger

XRP Ledger documents Ed25519 and secp256k1 ECDSA for transaction authorization.
