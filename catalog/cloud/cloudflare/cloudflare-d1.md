---
schema_version: 3
description: Cloudflare D1 provides SQL databases that Workers can access through a binding.
description_source: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "cloudflare-d1"
name: "Worker to D1 binding"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: "cloudflare"
uses_public_key_crypto: "yes"
key_exchange:
  status: needs-info
  since_version: null
  algorithm: null
  note: Cloudflare places Worker-to-D1 traffic on its internal network, where most connections have migrated and the remaining rollout is in progress. It gives no D1-specific rollout state or negotiated-group policy.
  sources:
    - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/
      title: PQC in Cloudflare products · Cloudflare SSL/TLS docs
      published: null
      accessed: 2026-12-11
      quote: When a Worker fetches data from a backend storage service (D1, KV, Durable Objects, R2, Workers AI, Hyperdrive, and similar)
    - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/
      title: PQC in Cloudflare products · Cloudflare SSL/TLS docs
      published: null
      accessed: 2026-12-11
      quote: A long tail of services is still in the process of being upgraded.
    - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/#cloudflare-internal-network
      title: Cloudflare internal network
      published: null
      accessed: 2026-12-03
      quote: A long tail of services is still in the process of being upgraded.
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "Cloudflare places this binding in the internal network matrix, where post-quantum signatures are listed as unavailable."
  sources:
    - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/#cloudflare-internal-network"
      title: "Cloudflare internal network"
      published: null
      accessed: "2026-12-03"
      quote: "Signatures Not yet"
summary: Cloudflare has migrated many internal connections to hybrid exchange, but the Worker-to-D1 binding lacks a specific guarantee. The documented internal signature path remains classical.
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
docs_url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/"
how_to_check: "Use the binding and ask for D1-specific evidence before making a database transport claim."
statements:
  - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/"
    title: "PQC in Cloudflare products · Cloudflare SSL/TLS docs"
    publisher: "Cloudflare"
    published: null
    accessed: "2026-12-03"
    kind: "status"
    quote: "Most internal connections have been migrated to X25519MLKEM768."
headline_scope: internal-transport
scope_sources:
  - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/
    title: PQC in Cloudflare products
    published: null
    accessed: 2026-12-03
    quote: When a Worker fetches data from a backend storage service (D1, KV, Durable Objects, R2, Workers AI, Hyperdrive, and similar), that connection is governed by the Cloudflare internal network section.
    id: key-exchange-1
  - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/#cloudflare-internal-network
    title: Cloudflare internal network
    published: null
    accessed: 2026-12-03
    quote: A long tail of services is still in the process of being upgraded.
    id: key-exchange-2
  - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/#cloudflare-internal-network
    title: Cloudflare internal network
    published: null
    accessed: 2026-12-03
    quote: Signatures Not yet
    id: signatures-1
  - id: trace-provider-4
    url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/
    title: Worker-to-D1 binding transport
    published: null
    accessed: 2026-12-10
    quote: that connection is governed by the Cloudflare internal network section.
  - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/
    title: PQC in Cloudflare products · Cloudflare SSL/TLS docs
    published: null
    accessed: 2026-12-11
    quote: When a Worker fetches data from a backend storage service (D1, KV, Durable Objects, R2, Workers AI, Hyperdrive, and similar)
    id: search-gap-key-exchange-1
  - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/
    title: PQC in Cloudflare products · Cloudflare SSL/TLS docs
    published: null
    accessed: 2026-12-11
    quote: A long tail of services is still in the process of being upgraded.
    id: search-gap-key-exchange-2
scopes:
  - id: internal-transport
    label: Worker-to-D1 managed connection
    operation: internal-transport
    plane: data
    applies_when: The Cloudflare-operated Worker-to-D1 path. Cloudflare describes an internal rollout and gives no D1-specific completion date.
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
        status: needs-info
        note: Cloudflare places Worker-to-D1 traffic on its internal network, where most connections have migrated and the remaining rollout is in progress. It gives no D1-specific rollout state or negotiated-group policy.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-gap-key-exchange-1
          - search-gap-key-exchange-2
      - role: server
        capability: key_exchange
        status: needs-info
        note: Cloudflare places Worker-to-D1 traffic on its internal network, where most connections have migrated and the remaining rollout is in progress. It gives no D1-specific rollout state or negotiated-group policy.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-gap-key-exchange-1
          - search-gap-key-exchange-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: Worker-to-D1 binding transport
    operation: tls
    plane: data
    applies_when: Worker requests to D1 traverse the Cloudflare internal network. Hybrid key exchange applies where that specific path has been migrated.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-4
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: cloud/cloudflare-internal
        version_constraint: Cloudflare internal TLS rollout
        applies_when: Worker requests to D1 traverse the Cloudflare internal network. Hybrid key exchange applies where that specific path has been migrated.
        feature: Worker-to-D1 binding transport
        source_refs:
          - trace-provider-4
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
---

Cloudflare has migrated many internal connections to hybrid exchange, but the Worker-to-D1 binding lacks a specific guarantee. The documented internal signature path remains classical.

## Official statements

- [PQC in Cloudflare products · Cloudflare SSL/TLS docs](<https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/>) · read 2026-12-03

## Official statements

- [PQC in Cloudflare products · Cloudflare SSL/TLS docs](<https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/>) · read 2026-12-03
