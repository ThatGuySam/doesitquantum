---
schema_version: 3
description: Rosenpass implements a key exchange and can supply keys to WireGuard.
description_source: https://rosenpass.eu/
latest_known_version: v0.2.3
latest_known_version_source: https://api.github.com/repos/rosenpass/rosenpass/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "rosenpass"
name: "Rosenpass"
kind: "software"
ecosystem: "tool"
vendor: "Rosenpass"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "Classic McEliece + Kyber"
  note: "Install Rosenpass on both peers and exchange their public keys through a trusted channel. Post-quantum exchange is the daemon’s normal operation. A plain WireGuard installation requires this additional setup."
  sources:
    - url: "https://rosenpass.eu/docs/"
      title: "The Rosenpass tool"
      published: null
      accessed: "2026-12-03"
      quote: "It uses two cryptographic methods, Classic McEliece and Kyber"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "The handshake authenticates both peers by possession of their static KEM private keys. It uses encapsulation for this step rather than a digital signature."
  sources:
    - url: "https://rosenpass.eu/whitepaper.pdf"
      title: "Rosenpass protocol whitepaper, section 1"
      published: null
      accessed: "2026-12-03"
      quote: "Authenticity is based on the security of Classic McEliece alone."
summary: "The Rosenpass daemon runs a post-quantum authenticated key exchange between configured peers. It can feed the resulting key to WireGuard or write it to a file."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: vpn
scope_sources:
  - url: https://rosenpass.eu/docs/
    title: The Rosenpass tool
    published: null
    accessed: '2026-12-03'
    quote: It uses two cryptographic methods, Classic McEliece and Kyber
    id: key-exchange-1
  - url: https://rosenpass.eu/whitepaper.pdf
    title: Rosenpass protocol whitepaper, section 1
    published: null
    accessed: '2026-12-03'
    quote: Authenticity is based on the security of Classic McEliece alone.
    id: signatures-1
scopes:
  - id: vpn
    label: Rosenpass peer key exchange
    operation: vpn
    plane: data
    applies_when: Two compatible Rosenpass peers. Consuming the resulting key from WireGuard is an optional downstream operation.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: peer
        capability: key_exchange
        status: pq-default
        note: Install Rosenpass on both peers and exchange their public keys through a trusted channel. Post-quantum exchange is the daemon’s normal operation.
          A plain WireGuard installation requires this additional setup.
        basis: primary
        since_version: null
        algorithm: Classic McEliece + Kyber
        source_refs:
          - key-exchange-1
      - role: peer
        capability: signatures
        status: not-applicable
        note: The handshake authenticates both peers by possession of their static KEM private keys. It uses encapsulation for this step rather than a digital
          signature.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

The Rosenpass daemon runs a post-quantum authenticated key exchange between configured peers. It can feed the resulting key to WireGuard or write it to a file.
