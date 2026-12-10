---
schema_version: 3
description: Cloudflare Access proxies SSH connections to private infrastructure.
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
id: "cloudflare-ssh"
name: "Access for Infrastructure SSH proxy"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: "cloudflare"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "mlkem768x25519-sha256"
  note: ""
  sources:
    - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/"
      title: "PQC in Cloudflare products · Cloudflare SSL/TLS docs"
      published: null
      accessed: "2026-12-03"
      quote: "The proxy defaults to post-quantum encryption across both ingress and egress SSH connections."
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
      quote: "Host keys Not yet Short-lived certificates Not yet"
summary: "Use compatible SSH endpoints on both sides of the Access proxy."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
docs_url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/"
how_to_check: "Use compatible SSH endpoints on both sides of the Access proxy."
statements:
  - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/"
    title: "PQC in Cloudflare products · Cloudflare SSL/TLS docs"
    publisher: "Cloudflare"
    published: null
    accessed: "2026-12-03"
    kind: "status"
    quote: "The proxy defaults to post-quantum encryption across both ingress and egress SSH connections."
headline_scope: ssh-server
scope_sources:
  - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/
    title: PQC in Cloudflare products · Cloudflare SSL/TLS docs
    published: null
    accessed: '2026-12-03'
    quote: The proxy defaults to post-quantum encryption across both ingress and egress SSH connections.
    id: key-exchange-1
  - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/
    title: PQC in Cloudflare products · Cloudflare SSL/TLS docs
    published: null
    accessed: '2026-12-03'
    quote: Host keys Not yet Short-lived certificates Not yet
    id: signatures-1
scopes:
  - id: ssh-server
    label: SSH proxy ingress
    operation: ssh
    plane: data
    applies_when: Cloudflare Access acting as the SSH proxy with a compatible endpoint on this leg.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        note: Cloudflare Access acting as the SSH proxy with a compatible endpoint on this leg.
        basis: primary
        since_version: null
        algorithm: mlkem768x25519-sha256
        source_refs:
          - key-exchange-1
      - role: server
        capability: signatures
        status: not-pq
        note: Cloudflare Access acting as the SSH proxy with a compatible endpoint on this leg.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: ssh-client
    label: SSH proxy egress
    operation: ssh
    plane: data
    applies_when: Cloudflare Access acting as the SSH proxy with a compatible endpoint on this leg.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: Cloudflare Access acting as the SSH proxy with a compatible endpoint on this leg.
        basis: primary
        since_version: null
        algorithm: mlkem768x25519-sha256
        source_refs:
          - key-exchange-1
      - role: client
        capability: signatures
        status: not-pq
        note: Cloudflare Access acting as the SSH proxy with a compatible endpoint on this leg.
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

Use compatible SSH endpoints on both sides of the Access proxy.

## Official statements

- [PQC in Cloudflare products · Cloudflare SSL/TLS docs](<https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/>) · read 2026-12-03
