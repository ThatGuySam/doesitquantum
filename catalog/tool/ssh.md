---
schema_version: 3
description: SSH is a protocol for secure remote login and other network services.
description_source: https://www.openssh.org/pq.html
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "ssh"
name: "SSH"
kind: "protocol"
ecosystem: "tool"
vendor: "IETF"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "9.0"
  algorithm: "sntrup761x25519-sha512 or mlkem768x25519-sha256"
  note: "OpenSSH enables hybrid SSH key exchange by default since 9.0. The negotiated method also depends on the peer."
  sources:
    - url: "https://www.openssh.org/pq.html"
      title: "OpenSSH Post-Quantum Cryptography"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ssh-mldsa44-ed25519"
  note: "OpenSSH implements this SSH signature scheme for compatible keys."
  sources:
    - url: "https://www.openssh.org/releasenotes.html"
      title: "OpenSSH: Release Notes"
      published: null
      accessed: "2026-12-03"
      quote: "enable hybrid post-quantum ssh-mldsa44-ed25519 signature algorithm"
summary: "OpenSSH offers hybrid SSH key exchange by default from 9.0. Check the negotiated group and host key separately."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: ssh
scope_sources:
  - url: https://www.openssh.org/pq.html
    title: OpenSSH Post-Quantum Cryptography
    published: null
    accessed: '2026-12-03'
    quote: OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0
    id: key-exchange-1
  - url: https://www.openssh.org/releasenotes.html
    title: 'OpenSSH: Release Notes'
    published: null
    accessed: '2026-12-03'
    quote: enable hybrid post-quantum ssh-mldsa44-ed25519 signature algorithm
    id: signatures-1
scopes:
  - id: ssh
    label: OpenSSH-based protocol transport
    operation: ssh
    plane: data
    applies_when: OpenSSH 9.0 or later with unchanged KexAlgorithms and a compatible peer. Other SSH implementations have separate defaults.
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
        note: OpenSSH enables hybrid SSH key exchange by default since 9.0. The negotiated method also depends on the peer.
        basis: primary
        since_version: '9.0'
        algorithm: sntrup761x25519-sha512 or mlkem768x25519-sha256
        source_refs:
          - key-exchange-1
      - role: client
        capability: signatures
        status: pq-opt-in
        note: OpenSSH implements this SSH signature scheme for compatible keys.
        basis: primary
        since_version: null
        algorithm: ssh-mldsa44-ed25519
        source_refs:
          - signatures-1
      - role: server
        capability: key_exchange
        status: pq-default
        note: OpenSSH enables hybrid SSH key exchange by default since 9.0. The negotiated method also depends on the peer.
        basis: primary
        since_version: '9.0'
        algorithm: sntrup761x25519-sha512 or mlkem768x25519-sha256
        source_refs:
          - key-exchange-1
      - role: server
        capability: signatures
        status: pq-opt-in
        note: OpenSSH implements this SSH signature scheme for compatible keys.
        basis: primary
        since_version: null
        algorithm: ssh-mldsa44-ed25519
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

OpenSSH offers hybrid SSH key exchange by default from 9.0. Check the negotiated group and host key separately.
