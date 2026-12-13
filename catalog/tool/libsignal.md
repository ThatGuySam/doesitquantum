---
schema_version: 3
description: libsignal implements the Signal Protocol for the official Signal clients and servers.
description_source: https://github.com/signalapp/libsignal
latest_known_version: "0.109.3"
latest_known_version_source: https://github.com/signalapp/libsignal/releases/tag/v0.109.3
latest_known_version_checked: 2026-12-13
status_changed: 2026-12-13
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "libsignal"
name: "libsignal"
kind: "software"
ecosystem: "tool"
vendor: "Signal"
parent: null
upstream_url: https://github.com/signalapp/libsignal
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "PQXDH (X25519 + CRYSTALS-Kyber-1024); Triple Ratchet (SPQR with ML-KEM-768)"
  note: "Reviewed at 0.108.8, the release pinned by the latest stable Signal Desktop, Android and iOS clients. Session setup performs PQXDH and requires SPQR on every new session (mandatory since 0.92.0). A prekey bundle must carry a Kyber prekey, and prekey messages from before PQXDH are rejected. The Kyber-1024 code comes from the libcrux-ml-kem crate, and the ML-KEM-768 code arrives through Signal's spqr crate."
  sources:
    - id: ls-pqxdh
      url: "https://raw.githubusercontent.com/signalapp/libsignal/v0.108.8/rust/protocol/src/ratchet.rs"
      title: "libsignal v0.108.8 · rust/protocol/src/ratchet.rs"
      published: null
      accessed: "2026-12-13"
      quote: "Performs the PQXDH key agreement and then sets up the Double Ratchet"
    - id: ls-kyber-required
      url: "https://raw.githubusercontent.com/signalapp/libsignal/v0.108.8/rust/protocol/src/state/bundle.rs"
      title: "libsignal v0.108.8 · rust/protocol/src/state/bundle.rs"
      published: null
      accessed: "2026-12-13"
      quote: "kyber_pre_key_public is required"
    - id: ls-x3dh-rejected
      url: "https://raw.githubusercontent.com/signalapp/libsignal/v0.108.8/rust/protocol/src/session.rs"
      title: "libsignal v0.108.8 · rust/protocol/src/session.rs"
      published: null
      accessed: "2026-12-13"
      quote: "X3DH no longer supported"
    - id: ls-spqr-required
      url: "https://raw.githubusercontent.com/signalapp/libsignal/v0.108.8/rust/protocol/src/ratchet.rs"
      title: "libsignal v0.108.8 · rust/protocol/src/ratchet.rs"
      published: null
      accessed: "2026-12-13"
      quote: "min_version: spqr::Version::V1, // Require that all clients speak SPQR"
    - id: ls-mlkem-crate
      url: "https://raw.githubusercontent.com/signalapp/libsignal/v0.108.8/rust/protocol/Cargo.toml"
      title: "libsignal v0.108.8 · rust/protocol/Cargo.toml"
      published: null
      accessed: "2026-12-13"
      quote: "libcrux-ml-kem = { workspace = true, features = [\"kyber\", \"mlkem1024\"] }"
    - id: ls-spqr-forced
      url: "https://raw.githubusercontent.com/signalapp/libsignal/v0.92.0/RELEASE_NOTES.md"
      title: "libsignal v0.92.0 · RELEASE_NOTES.md"
      published: null
      accessed: "2026-12-13"
      quote: "Force use of SPQR v1 for all newly initiated sessions."
    - id: ls-kyber-1024
      url: "https://raw.githubusercontent.com/signalapp/libsignal/v0.108.8/rust/protocol/src/pqxdh.rs"
      title: "libsignal v0.108.8 · rust/protocol/src/pqxdh.rs"
      published: null
      accessed: "2026-12-13"
      quote: "WhisperText_X25519_SHA-256_CRYSTALS-KYBER-1024"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "XEdDSA (Curve25519)"
  note: "The classical identity key signs the prekeys, including the Kyber prekey."
  sources:
    - id: ls-pqxdh-authentication
      url: "https://signal.org/docs/specifications/pqxdh/"
      title: "The PQXDH Key Agreement Protocol"
      published: null
      accessed: "2026-12-13"
      quote: "Authentication in PQXDH is not quantum-secure."
summary: "libsignal sets up Signal Protocol sessions with PQXDH and requires the SPQR post-quantum ratchet on new sessions. Identity keys and prekey signatures are classical."
last_verified: "2026-12-13"
confidence: "primary"
headline_scope: peer-session
scopes:
  - id: peer-session
    label: Signal Protocol session
    operation: peer-session
    plane: data
    applies_when: Two parties set up a one-to-one Signal Protocol session with libsignal 0.108.8.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - ls-pqxdh
    claims:
      - role: peer
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - ls-pqxdh
          - ls-kyber-required
          - ls-x3dh-rejected
          - ls-spqr-required
          - ls-spqr-forced
          - ls-kyber-1024
        note: Session setup performs PQXDH, requires a Kyber prekey, requires SPQR and rejects prekey messages from before PQXDH.
        since_version: null
        algorithm: PQXDH (X25519 + CRYSTALS-Kyber-1024); Triple Ratchet (SPQR with ML-KEM-768)
      - role: peer
        capability: signatures
        status: not-pq
        basis: primary
        source_refs:
          - ls-pqxdh-authentication
        note: The PQXDH authentication step still relies on classical public keys.
        since_version: null
        algorithm: XEdDSA (Curve25519)
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements: []
dependencies:
  - target: crates/libcrux-ml-kem
    constraint: "0.0.10"
    usage: runtime
    basis: declared
    phase: runtime
    source: https://raw.githubusercontent.com/signalapp/libsignal/v0.108.8/Cargo.toml
---

libsignal sets up Signal Protocol sessions with PQXDH and requires the SPQR post-quantum ratchet on new sessions. Identity keys and prekey signatures are classical.

This entry covers the library's one-to-one session setup at 0.108.8. The applications that bundle libsignal decide which release their users run. Group messaging, sealed sender, calls and the other crates in the repository are outside this assessment.
