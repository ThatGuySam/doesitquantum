---
schema_version: 3
description: Cloudflare Load Balancing routes application traffic across origin servers.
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
id: "cloudflare-lb"
name: "Proxied Layer 7 Load Balancing"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: "cloudflare"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: ""
  sources:
    - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/"
      title: "PQC in Cloudflare products · Cloudflare SSL/TLS docs"
      published: null
      accessed: "2026-12-03"
      quote: "Key agreement \u2705 X25519MLKEM768"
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
      quote: "Signatures \U0001F4DD Planned via Merkle Tree Certificates"
summary: "Use proxied mode for Cloudflare edge TLS and evaluate the destination directly for DNS-only balancing."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "provider-managed"
docs_url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/"
how_to_check: "Use proxied mode for Cloudflare edge TLS and evaluate the destination directly for DNS-only balancing."
statements:
  - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/"
    title: "Post-quantum cryptography (PQC) · Cloudflare SSL/TLS docs"
    publisher: "Cloudflare"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Cloudflare post-quantum key agreements are only supported in protocols based on TLS 1.3 (including HTTP/3)."
headline_scope: tls-leg
scope_sources:
  - id: tls-policy-1
    url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/
    title: PQC in Cloudflare products · Cloudflare SSL/TLS docs
    quote: any proxied hostname or HTTPS application behind Cloudflare
    published: null
    accessed: 2026-12-03
  - id: edge-tls-default
    url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/#1-visitor-to-cloudflare
    title: Cloudflare · visitor TLS
    quote: all websites and APIs served through Cloudflare over TLS 1.3 support post-quantum hybrid key agreement
    published: null
    accessed: 2026-12-03
scopes:
  - id: tls-leg
    label: Visitor to proxied balancer
    operation: tls
    plane: data
    applies_when: Proxied HTTPS hostname, with TLS 1.3 at Cloudflare’s edge and a compatible client.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - tls-policy-1
      - edge-tls-default
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - tls-policy-1
          - edge-tls-default
        note: The visitor uses Cloudflare’s proxied edge TLS. DNS-only balancing leaves TLS to the destination.
        since_version: null
        algorithm: X25519MLKEM768
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Use proxied mode for Cloudflare edge TLS and evaluate the destination directly for DNS-only balancing.

## Official statements

- [Post-quantum cryptography &#40;PQC&#41; · Cloudflare SSL/TLS docs](<https://developers.cloudflare.com/ssl/post-quantum-cryptography/>) · read 2026-12-03
