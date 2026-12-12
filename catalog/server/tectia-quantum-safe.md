---
schema_version: 3
description: Tectia SSH Server accepts SSH connections for remote access and file transfer.
description_source: https://www.ssh.com/tectia-server-product-update
latest_known_version: 7.1.0
latest_known_version_source: https://www.ssh.com/tectia-server-product-update
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "tectia-quantum-safe"
name: "Tectia SSH Server (Quantum Safe Edition)"
kind: "server"
ecosystem: "server"
vendor: "SSH Communications Security"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "6.6"
  algorithm: "Hybrid ECDH with a post-quantum KEM"
  note: "The Quantum Safe Edition license is required. Older custom configurations can retain their previous preferences. The SSH client must also support and prefer a shared hybrid option."
  sources:
    - url: "https://www.ssh.com/tectia-server-product-update"
      title: "Tectia SSH Server product updates"
      published: null
      accessed: "2026-12-03"
      quote: "enabled by default when Tectia Quantum Safe Edition license is installed:"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RSA, DSA, ECDSA, Ed25519"
  note: "The Tectia 6.6 and 7.0 administrator manuals list classical SSH host signatures for server authentication."
  sources:
    - url: "https://docs.ssh.com/manuals/server-admin/66/serverauth-pk.html"
      title: "Tectia Server 6.6: Server Authentication with Public Keys"
      published: null
      accessed: "2026-12-03"
      quote: "The server is authenticated with a digital signature based on an RSA, DSA, ECDSA or Ed25519 public-key algorithm."
    - url: "https://docs.ssh.com/manuals/server-admin/70/serverauth-pk.html"
      title: "Tectia Server 7.0: Server Authentication with Public Keys"
      published: null
      accessed: "2026-12-03"
      quote: "The server is authenticated with a digital signature based on an RSA, DSA, ECDSA or Ed25519 public-key algorithm."
summary: Tectia 6.6+ enables hybrid SSH key exchange with a Quantum Safe Edition license and compatible client. Existing custom settings may retain older preferences. Documented host-key signatures remain classical.
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "www.ssh.com"
statements:
  - url: "https://www.ssh.com/tectia-server-product-update"
    title: "Tectia Server release notes"
    published: null
    accessed: "2026-12-03"
    quote: "Added support for RFC 9941 sntrup761x25519-sha512 PQC hybrid KEX algorithm."
    publisher: "SSH Communications Security"
    kind: "release-notes"
headline_scope: ssh
scope_sources:
  - url: https://www.ssh.com/tectia-server-product-update
    title: Tectia SSH Server product updates
    published: null
    accessed: '2026-12-03'
    quote: 'enabled by default when Tectia Quantum Safe Edition license is installed:'
    id: key-exchange-1
  - id: signature-evidence-1
    url: https://docs.ssh.com/manuals/server-admin/66/serverauth-pk.html
    title: 'Tectia Server 6.6: Server Authentication with Public Keys'
    published: null
    accessed: '2026-12-03'
    quote: The server is authenticated with a digital signature based on an RSA, DSA, ECDSA or Ed25519 public-key algorithm.
  - id: signature-evidence-2
    url: https://docs.ssh.com/manuals/server-admin/70/serverauth-pk.html
    title: 'Tectia Server 7.0: Server Authentication with Public Keys'
    published: null
    accessed: '2026-12-03'
    quote: The server is authenticated with a digital signature based on an RSA, DSA, ECDSA or Ed25519 public-key algorithm.
scopes:
  - id: ssh
    label: Quantum Safe Edition SSH listener
    operation: ssh
    plane: data
    applies_when: A new Tectia server using the Quantum Safe Edition license, with a client that offers a compatible hybrid key exchange.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        note: The Quantum Safe Edition license is required. Older custom configurations can retain their previous preferences. The SSH client must also support and prefer a shared hybrid option.
        basis: primary
        since_version: '6.6'
        algorithm: Hybrid ECDH with a post-quantum KEM
        source_refs:
          - key-exchange-1
      - role: server
        capability: signatures
        status: not-pq
        note: The Tectia 6.6 and 7.0 administrator manuals list classical SSH host signatures for server authentication.
        source_refs:
          - signature-evidence-1
          - signature-evidence-2
        basis: primary
        since_version: null
        algorithm: RSA, DSA, ECDSA, Ed25519
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Tectia 6.6+ enables hybrid SSH key exchange with a Quantum Safe Edition license and compatible client. Existing custom settings may retain older preferences. Documented host-key signatures remain classical.

## Official statements

- [Tectia Server release notes](<https://www.ssh.com/tectia-server-product-update>) · read 2026-12-03
