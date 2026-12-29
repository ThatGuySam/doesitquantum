---
schema_version: 3
description: Solana is a blockchain that runs programs and records transactions.
description_source: https://blueshift.gg/research/quantum-proofing-solana
latest_known_version: v4.5.0
latest_known_version_source: https://github.com/anza-xyz/agave/releases/tag/v4.5.0
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "solana"
name: "Solana"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Solana uses Ed25519 for ordinary transactions. The optional Winternitz vault adds a separate signature check for vault spends."
last_verified: "2026-12-09"
confidence: "primary"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This field covers the ledger itself. Peer transport is outside the rating."
  sources: []
signatures:
  status: pq-opt-in
  requires: [api-call]
  since_version: null
  algorithm: Winternitz one-time signatures (vault), Ed25519 (native)
  note: "Blueshift’s optional Winternitz vault runs as a mainnet program. Its withdrawal check is separate from the native Ed25519 transaction signature. On December 17, 2026, the Solana Foundation moved its targets for post-quantum asset security and consensus safety to February 2027. Quantumglow remains planned for the end of 2027."
  sources:
    - url: "https://raw.githubusercontent.com/solana-foundation/solana-com/7e2bec29e3685396fa4e2f08d56b8bd9e9482a78/apps/docs/content/docs/en/core/transactions/transaction-structure.mdx"
      title: Solana transaction structure
      published: null
      accessed: "2026-12-28"
      quote: is a 64-byte Ed25519 signature of the serialized
    - url: https://blueshift.gg/research/quantum-proofing-solana
      title: "Blueshift: Quantum-Proofing Solana"
      published: 2026-04-27
      accessed: 2026-12-03
      quote: The vault operates as a standard Solana program. No SIMDs, no validator upgrades, no governance votes. It works today, on mainnet
    - url: "https://raw.githubusercontent.com/solana-foundation/solana-com/7e2bec29e3685396fa4e2f08d56b8bd9e9482a78/apps/media/content/posts/solana-is-going-post-quantum.mdx"
      title: "Solana Foundation’s December 3 roadmap"
      published: 2026-12-03
      accessed: "2026-12-28"
      quote: Quantumglow is planned to be live by the end of 2027.
    - url: "https://raw.githubusercontent.com/solana-foundation/solana-com/7e2bec29e3685396fa4e2f08d56b8bd9e9482a78/apps/media/content/posts/announcing-solanas-post-quantum-working-group.mdx"
      title: "Solana Foundation’s Post-Quantum Working Group announcement"
      published: 2026-12-09
      accessed: "2026-12-28"
      quote: targeting post-quantum asset security on mainnet by March 31, 2027, and post-quantum consensus on mainnet by the end of 2027.
    - url: "https://raw.githubusercontent.com/solana-foundation/solana-com/7e2bec29e3685396fa4e2f08d56b8bd9e9482a78/apps/media/content/posts/solana-accelerates-post-quantum-roadmap-to-february-including-consensus.mdx"
      title: "Solana Foundation’s revised mainnet targets"
      published: "2026-12-17"
      accessed: "2026-12-28"
      quote: "Solana core developers are now targeting February 2027 for both post-quantum asset security and consensus safety"
    - url: "https://raw.githubusercontent.com/blueshift-gg/solana-winternitz-vault/beb312c7a62914079d68e7eee2c1a3e44bda7a3d/src/lib.rs"
      title: "Blueshift Winternitz vault program interface"
      published: null
      accessed: "2026-12-28"
      quote: "VaultInstructions::OpenVault => OpenVault::deserialize(data)?.process(accounts),"
    - url: "https://raw.githubusercontent.com/blueshift-gg/solana-winternitz-vault/beb312c7a62914079d68e7eee2c1a3e44bda7a3d/Readme.md"
      title: "Blueshift Winternitz vault initialization"
      published: null
      accessed: "2026-12-28"
      quote: "Initialize a new vault by:\n\n- Generating a new **Winternitz keypair**."
headline_scope: transaction-signing
scope_sources:
  - url: "https://raw.githubusercontent.com/solana-foundation/solana-com/7e2bec29e3685396fa4e2f08d56b8bd9e9482a78/apps/docs/content/docs/en/core/transactions/transaction-structure.mdx"
    title: Solana transaction structure
    published: null
    accessed: "2026-12-28"
    quote: is a 64-byte Ed25519 signature of the serialized
    id: signatures-1
  - url: https://blueshift.gg/research/quantum-proofing-solana
    title: "Blueshift: Quantum-Proofing Solana"
    published: 2026-04-27
    accessed: 2026-12-03
    quote: The vault operates as a standard Solana program. No SIMDs, no validator upgrades, no governance votes. It works today, on mainnet
    id: signatures-2
  - url: "https://raw.githubusercontent.com/solana-foundation/solana-com/7e2bec29e3685396fa4e2f08d56b8bd9e9482a78/apps/media/content/posts/solana-is-going-post-quantum.mdx"
    title: "Solana Foundation’s December 3 roadmap"
    published: 2026-12-03
    accessed: "2026-12-28"
    quote: Quantumglow is planned to be live by the end of 2027.
    id: signatures-3
  - url: "https://raw.githubusercontent.com/solana-foundation/solana-com/7e2bec29e3685396fa4e2f08d56b8bd9e9482a78/apps/media/content/posts/announcing-solanas-post-quantum-working-group.mdx"
    title: "Solana Foundation’s Post-Quantum Working Group announcement"
    published: 2026-12-09
    accessed: "2026-12-28"
    quote: targeting post-quantum asset security on mainnet by March 31, 2027, and post-quantum consensus on mainnet by the end of 2027.
    id: signatures-4
  - url: https://raw.githubusercontent.com/anza-xyz/agave/v4.5.0/tls-utils/src/crypto_provider.rs
    title: Agave TLS crypto provider
    published: null
    accessed: 2026-12-10
    quote: Disable all key exchange algorithms except X25519
    id: mainnet-transport-1
  - url: https://raw.githubusercontent.com/anza-xyz/agave/v4.5.0/streamer/src/quic.rs
    title: Agave QUIC server
    published: null
    accessed: 2026-12-10
    quote: tls_server_config_builder().with_single_cert
    id: mainnet-transport-2
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/solana-foundation/solana-com/7e2bec29e3685396fa4e2f08d56b8bd9e9482a78/apps/media/content/posts/solana-accelerates-post-quantum-roadmap-to-february-including-consensus.mdx"
    title: "Solana Foundation’s revised mainnet targets"
    published: "2026-12-17"
    accessed: "2026-12-28"
    quote: "Solana core developers are now targeting February 2027 for both post-quantum asset security and consensus safety"
  - id: "signatures-setup-2"
    url: "https://raw.githubusercontent.com/blueshift-gg/solana-winternitz-vault/beb312c7a62914079d68e7eee2c1a3e44bda7a3d/src/lib.rs"
    title: "Blueshift Winternitz vault program interface"
    published: null
    accessed: "2026-12-28"
    quote: "VaultInstructions::OpenVault => OpenVault::deserialize(data)?.process(accounts),"
  - id: "signatures-setup-3"
    url: "https://raw.githubusercontent.com/blueshift-gg/solana-winternitz-vault/beb312c7a62914079d68e7eee2c1a3e44bda7a3d/Readme.md"
    title: "Blueshift Winternitz vault initialization"
    published: null
    accessed: "2026-12-28"
    quote: "Initialize a new vault by:\n\n- Generating a new **Winternitz keypair**."
scopes:
  - id: transaction-signing
    label: Solana optional Winternitz vault verification
    operation: transaction-signing
    plane: data
    applies_when: The documented transaction authorization or verification operation named in this scope. Node transport and other signature paths are separate.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - signatures-1
      - signatures-2
      - signatures-3
      - signatures-4
    claims:
      - role: local
        capability: signatures
        status: pq-opt-in
        note: "Blueshift’s optional Winternitz vault runs as a mainnet program. Its withdrawal check is separate from the native Ed25519 transaction signature. On December 17, 2026, the Solana Foundation moved its targets for post-quantum asset security and consensus safety to February 2027. Quantumglow remains planned for the end of 2027."
        basis: primary
        since_version: null
        algorithm: Winternitz one-time signatures (vault), Ed25519 (native)
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-3
          - signatures-4
          - signatures-setup
          - signatures-setup-2
          - signatures-setup-3
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: ordinary-transactions
    label: Ordinary Solana transaction verification
    operation: transaction-signing
    plane: data
    applies_when: Standard Solana transaction signatures.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - signatures-1
      - signatures-2
      - signatures-3
      - signatures-4
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: Ordinary transactions use Ed25519. The Winternitz vault adds a separate spending condition.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
          - signatures-4
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: mainnet-transport
    label: Agave transaction-ingress QUIC
    operation: node-transport
    plane: data
    applies_when: Agave v4.5.0 transaction-ingress QUIC server and clients connecting to that listener.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - mainnet-transport-1
      - mainnet-transport-2
    claims:
      - role: peer
        capability: key_exchange
        status: not-pq
        note: The published Agave TLS provider limits key agreement to X25519 for its QUIC transaction server. Gossip and public JSON-RPC use separate paths.
        basis: primary
        since_version: null
        algorithm: X25519 in TLS 1.3
        source_refs:
          - mainnet-transport-1
          - mainnet-transport-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Solana

Solana uses Ed25519 for ordinary transactions. The optional Winternitz vault adds a separate signature check for vault spends.
