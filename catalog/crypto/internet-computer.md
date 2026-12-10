---
schema_version: 3
description: The Internet Computer is a layer-1 network of subnets that host and execute canisters.
description_source: https://docs.internetcomputer.org/references/ic-interface-spec/
latest_known_version: release-2026-12-03_11-52-base
latest_known_version_source: https://github.com/dfinity/ic/releases/tag/release-2026-12-03_11-52-base
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: This mainnet uses public-key signatures for transaction authorization.
aliases: []
id: internet-computer
name: Internet Computer
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: needs-info
  algorithm: TLS over QUIC
  note: Replica peers use TLS 1.3 over QUIC. The tagged code uses the rustls AWS-LC provider without overriding its groups. The crate can prefer hybrid key agreement in compatible builds. The live subnet groups and peer version overlap remain unresolved.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/dfinity/ic/release-2026-12-03_11-52-base/rs/p2p/quic_transport/src/lib.rs
      title: Replica subnet peer transport
      published: null
      accessed: 2026-12-10
      quote: Transport layer based on QUIC
    - url: https://raw.githubusercontent.com/dfinity/ic/release-2026-12-03_11-52-base/rs/crypto/src/tls/rustls/client_handshake.rs
      title: DFINITY replica TLS client
      published: null
      accessed: 2026-12-10
      quote: rustls::crypto::aws_lc_rs::default_provider()
signatures:
  status: not-pq
  algorithm: Ed25519 and ECDSA (P-256 and secp256k1)
  note: The interface specification supports Ed25519 and ECDSA for ordinary directly signed ingress. WebAuthn, delegation, and canister authorization have separate rules.
  since_version: null
  sources:
    - url: https://docs.internetcomputer.org/references/ic-interface-spec/
      title: Internet Computer interface specification
      published: null
      accessed: 2026-12-10
      quote: Public keys must be valid for signature schemes Ed25519 or ECDSA
summary: The interface specification supports Ed25519 and ECDSA for ordinary directly signed ingress. WebAuthn, delegation, and canister authorization have separate rules. Replica peers use TLS 1.3 over QUIC. The tagged code uses the rustls AWS-LC provider without overriding its groups. The crate can prefer hybrid key agreement in compatible builds. The live subnet groups and peer version overlap remain unresolved.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/dfinity/ic
---

The interface specification supports Ed25519 and ECDSA for ordinary directly signed ingress. WebAuthn, delegation, and canister authorization have separate rules. Replica peers use TLS 1.3 over QUIC. The tagged code uses the rustls AWS-LC provider without overriding its groups. The crate can prefer hybrid key agreement in compatible builds. The live subnet groups and peer version overlap remain unresolved.

## Node release

The DFINITY repository marks this replica base release latest. Individual subnet deployments are governed separately. [Internet Computer node source](https://github.com/dfinity/ic/releases/tag/release-2026-12-03_11-52-base)

## Post-quantum signatures

No shipped post-quantum ingress signatures or official activation schedule was verified. Community canister experiments have narrower scope.
