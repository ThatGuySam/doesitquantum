---
schema_version: 3
description: Cloudflare's internal connections carry traffic between its services and infrastructure.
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
id: "cloudflare-internal"
name: "Internal service-to-service TLS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: "cloudflare"
uses_public_key_crypto: "yes"
key_exchange:
  status: "needs-info"
  since_version: null
  algorithm: null
  note: "Cloudflare documents mixed coverage without a per-service guarantee."
  sources:
    - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/"
      title: "PQC in Cloudflare products · Cloudflare SSL/TLS docs"
      published: null
      accessed: "2026-12-03"
      quote: "Most internal connections have been migrated to X25519MLKEM768."
    - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/#cloudflare-internal-network"
      title: "Cloudflare internal network"
      published: null
      accessed: "2026-12-03"
      quote: "A long tail of services is still in the process of being upgraded."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/"
      title: "PQC in Cloudflare products · Cloudflare SSL/TLS docs"
      published: null
      accessed: "2026-12-03"
      quote: "Signatures Not yet"
summary: "Ask for the specific internal path if the workload requires end-to-end evidence."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
docs_url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/"
how_to_check: "Ask for the specific internal path if the workload requires end-to-end evidence."
statements:
  - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/"
    title: "PQC in Cloudflare products · Cloudflare SSL/TLS docs"
    publisher: "Cloudflare"
    published: null
    accessed: "2026-12-03"
    kind: "status"
    quote: "Most internal connections have been migrated to X25519MLKEM768."
headline_scope: tls
scope_sources:
  - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/
    title: PQC in Cloudflare products · Cloudflare SSL/TLS docs
    published: null
    accessed: '2026-12-03'
    quote: Most internal connections have been migrated to X25519MLKEM768.
    id: key-exchange-1
  - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/#cloudflare-internal-network
    title: Cloudflare internal network
    published: null
    accessed: '2026-12-03'
    quote: A long tail of services is still in the process of being upgraded.
    id: key-exchange-2
  - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/
    title: PQC in Cloudflare products · Cloudflare SSL/TLS docs
    published: null
    accessed: '2026-12-03'
    quote: Signatures Not yet
    id: signatures-1
scopes:
  - id: tls
    label: Managed internal service TLS
    operation: tls
    plane: data
    applies_when: Cloudflare-operated internal connections. Cloudflare documents broad but incomplete deployment and does not identify every service leg.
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
        note: Cloudflare documents mixed coverage without a per-service guarantee.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: client
        capability: signatures
        status: not-pq
        note: Cloudflare-operated internal connections. Cloudflare documents broad but incomplete deployment and does not identify every service leg.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
      - role: server
        capability: key_exchange
        status: needs-info
        note: Cloudflare documents mixed coverage without a per-service guarantee.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: server
        capability: signatures
        status: not-pq
        note: Cloudflare-operated internal connections. Cloudflare documents broad but incomplete deployment and does not identify every service leg.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: standard/x25519mlkem768
    constraint: Cloudflare internal paths already migrated to X25519MLKEM768
    basis: declared
    usage: possible
    phase: runtime
    source: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/
---

Ask for the specific internal path if the workload requires end-to-end evidence.

## Official statements

- [PQC in Cloudflare products · Cloudflare SSL/TLS docs](<https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/>) · read 2026-12-03
