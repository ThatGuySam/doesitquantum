---
schema_version: 3
description: Cloudflare operates a network for delivery, security, and application hosting.
description_source: https://www.cloudflare.com/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "cloudflare"
name: "Cloudflare"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Internal migration is incomplete."
  sources:
    - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/"
      title: "PQC in Cloudflare products · Cloudflare SSL/TLS docs"
      published: null
      accessed: "2026-12-03"
      quote: "A long tail of services is still in the process of being upgraded."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "In December 2026 Cloudflare moved its full migration target from 2029 to 2027. Visitor TLS signatures are still planned."
  sources:
    - url: https://blog.cloudflare.com/project-quantum-leap/
      title: "Cloudflare will be fully post-quantum in 2027"
      published: "2026-12-03"
      accessed: "2026-12-21"
      quote: "We are accelerating that plan to complete the work next year, 2027."
    - url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/
      title: "Cloudflare visitor TLS signatures"
      published: null
      accessed: "2026-12-21"
      quote: "Planned via Merkle Tree Certificates"
    - url: "https://blog.cloudflare.com/post-quantum-roadmap/"
      title: "Cloudflare targets 2029 for full post-quantum security | Cloudflare Blog"
      published: "2026-04-07"
      accessed: "2026-12-03"
      quote: "including authentication for our entire product suite by 2029"
summary: "Cloudflare is not fully post-quantum because public edge authentication and part of its internal key exchange migration remain unfinished."
last_verified: "2026-12-21"
confidence: "primary"
statement_hosts:
  - "blog.cloudflare.com"
  - "developers.cloudflare.com"
statements:
  - url: "https://blog.cloudflare.com/project-quantum-leap/"
    title: "Cloudflare will be fully post-quantum in 2027"
    publisher: "Cloudflare"
    published: "2026-12-03"
    accessed: "2026-12-21"
    kind: "roadmap"
    quote: "We are accelerating that plan to complete the work next year, 2027."
    target_date: "2027"
  - url: "https://blog.cloudflare.com/cloudflare-certificate-authority/"
    title: "Building a certificate authority for the whole Internet"
    publisher: "Cloudflare"
    published: "2026-09-29"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "These processes happen in the open, and we’ll share more updates as they proceed, through to the first Merkle Tree Certificates in early 2027."
    target_date: "2027"
  - url: "https://blog.cloudflare.com/post-quantum-roadmap/"
    title: "Cloudflare targets 2029 for full post-quantum security"
    publisher: "Cloudflare"
    published: "2026-04-07"
    accessed: "2026-12-03"
    kind: "roadmap"
    quote: "We now target 2029 to be fully post-quantum (PQ) secure including, crucially, post-quantum authentication."
    target_date: "2029"
  - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/"
    title: "PQC in Cloudflare products · Cloudflare SSL/TLS docs"
    publisher: "Cloudflare"
    published: null
    accessed: "2026-12-03"
    kind: "status"
    quote: "Most internal connections have been migrated to X25519MLKEM768."
headline_scope: provider-portfolio
scopes:
  - id: provider-portfolio
    label: Cloudflare product portfolio
    operation: provider-portfolio
    plane: data
    applies_when: The provider’s cataloged products have individually assessed operations.
    roles: []
    role_coverage: unreviewed
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: Cloudflare visitor-facing TLS
    operation: tls
    plane: data
    applies_when: Inbound TLS 1.3 at the Cloudflare edge.
    roles:
      - server
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: supplier-1
        role: server
        capability: key_exchange
        group: transport
        target: cloud/cloudflare-edge
        version_constraint: Cloudflare edge endpoint
        applies_when: Inbound TLS 1.3 at the Cloudflare edge.
        feature: Cloudflare visitor-facing TLS
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
how_to_check: For Containers, inspect the image or Dockerfile specified by the deployment configuration.
scope_sources:
  - id: trace-provider-1
    url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/
    title: Cloudflare visitor-facing TLS
    published: null
    accessed: 2026-12-10
    quote: Inbound TLS 1.3 (including QUIC) from end-user clients to Cloudflare
---

Cloudflare is not fully post-quantum because public edge authentication and part of its internal key exchange migration remain unfinished.

Cloudflare moved its target for full post-quantum security from 2029 to 2027. Its product tracker still lists visitor TLS signatures as planned.

## Container images

The deployment configuration supplies a registry image or a Dockerfile. [Cloudflare Containers image management](https://developers.cloudflare.com/containers/guides/image-management/).

## Official statements

- [Cloudflare will be fully post-quantum in 2027](<https://blog.cloudflare.com/project-quantum-leap/>) · 2026-12-03 · Target 2027
- [Building a certificate authority for the whole Internet](<https://blog.cloudflare.com/cloudflare-certificate-authority/>) · 2026-09-29 · Target 2027
- [Cloudflare targets 2029 for full post-quantum security](<https://blog.cloudflare.com/post-quantum-roadmap/>) · 2026-04-07 · Target 2029
- [PQC in Cloudflare products · Cloudflare SSL/TLS docs](<https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/>) · read 2026-12-03
