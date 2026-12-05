---
schema_version: 3
description: Tectia SSH Client connects to remote SSH servers for file transfer and remote access.
description_source: https://docs.ssh.com/manuals/client-user/66/csc-algorithms-kexs.html
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "tectia-quantum-safe-client"
name: "Tectia SSH Client (Quantum Safe Edition)"
kind: "app"
ecosystem: "tool"
vendor: "SSH Communications Security"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "6.6 series"
  algorithm: "Hybrid ML-KEM, FrodoKEM, NTRU Prime or Kyber with ECDH"
  note: "The vendor’s 6.6 manual lists the order for new configurations. A license is required. Review explicit key-exchange lists carried forward from older installations."
  sources:
    - url: "https://docs.ssh.com/manuals/client-user/66/csc-algorithms-kexs.html"
      title: "Tectia Client: Key-Exchange Algorithms"
      published: null
      accessed: "2026-12-03"
      quote: "Default KEXs (in order of client-side preference)"
    - url: "https://docs.ssh.com/manuals/client-user/70/client-planinstall.html"
      title: "Preparing for Installation"
      published: null
      accessed: "2026-12-03"
      quote: "Hybrid Key Exchange algorithms, that require the Tectia Quantum Safe Edition license"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The cited documentation establishes key exchange. Evidence for post-quantum signatures is insufficient."
  sources: []
summary: "The Quantum Safe Edition client ranks hybrid exchanges ahead of classical ones for SSH and SFTP connections to a compatible server."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: ssh
scope_sources:
  - url: https://docs.ssh.com/manuals/client-user/66/csc-algorithms-kexs.html
    title: 'Tectia Client: Key-Exchange Algorithms'
    published: null
    accessed: '2026-12-03'
    quote: Default KEXs (in order of client-side preference)
    id: key-exchange-1
  - url: https://docs.ssh.com/manuals/client-user/70/client-planinstall.html
    title: Preparing for Installation
    published: null
    accessed: '2026-12-03'
    quote: Hybrid Key Exchange algorithms, that require the Tectia Quantum Safe Edition license
    id: key-exchange-2
scopes:
  - id: ssh
    label: Tectia client outbound SSH and SFTP
    operation: ssh
    plane: data
    applies_when: The Quantum Safe Edition client using its default hybrid-first key exchange preferences.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: The vendor’s 6.6 manual lists the order for new configurations. A license is required. Review explicit key-exchange lists carried forward
          from older installations.
        basis: primary
        since_version: 6.6 series
        algorithm: Hybrid ML-KEM, FrodoKEM, NTRU Prime or Kyber with ECDH
        source_refs:
          - key-exchange-1
          - key-exchange-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

The Quantum Safe Edition client ranks hybrid exchanges ahead of classical ones for SSH and SFTP connections to a compatible server.
