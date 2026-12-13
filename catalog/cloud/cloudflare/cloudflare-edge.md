---
schema_version: 3
description: Cloudflare's edge servers accept web traffic for proxied sites and Pages.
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
id: "cloudflare-edge"
name: "Proxied website and Pages viewer TLS"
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
      quote: "Key agreement ✅ X25519MLKEM768"
    - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/"
      title: "Post-quantum cryptography (PQC) · Cloudflare SSL/TLS docs"
      published: null
      accessed: "2026-12-03"
      quote: "all websites and APIs served through Cloudflare over TLS 1.3 support post-quantum hybrid key agreement."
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
      quote: "Signatures 📝 Planned via Merkle Tree Certificates"
summary: "Cloudflare’s edge uses X25519MLKEM768 by default with TLS 1.3 clients that offer it. Certificates are still classical. Cloudflare plans post-quantum authentication through Merkle Tree Certificates, with the first expected in early 2027."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
console_url: "https://dash.cloudflare.com/?to=/:account/:zone/ssl-tls/edge-certificates"
docs_url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/"
how_to_check: "Confirm the hostname is proxied and test it with a TLS 1.3 client."
statement_hosts:
  - "blog.cloudflare.com"
statements:
  - url: "https://blog.cloudflare.com/cloudflare-certificate-authority/"
    title: "Building a certificate authority for the whole Internet"
    publisher: "Cloudflare"
    published: "2026-09-29"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "These processes happen in the open, and we’ll share more updates as they proceed, through to the first Merkle Tree Certificates in early 2027."
    target_date: "2027"
  - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/"
    title: "Post-quantum cryptography (PQC) · Cloudflare SSL/TLS docs"
    publisher: "Cloudflare"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Cloudflare post-quantum key agreements are only supported in protocols based on TLS 1.3 (including HTTP/3)."
headline_scope: tls-leg
scope_sources:
  - id: tls-policy-2
    url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/
    title: Post-quantum cryptography (PQC) · Cloudflare SSL/TLS docs
    quote: all websites and APIs served through Cloudflare over TLS 1.3 support post-quantum hybrid key agreement.
    published: null
    accessed: 2026-12-03
scopes:
  - id: tls-leg
    label: Visitor to edge
    operation: tls
    plane: data
    applies_when: Cloudflare proxies the hostname and terminates TLS 1.3 from a compatible client.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - tls-policy-2
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - tls-policy-2
        note: Cloudflare enables hybrid key exchange for compatible clients on the visitor-facing connection.
        since_version: null
        algorithm: X25519MLKEM768
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Cloudflare’s edge uses X25519MLKEM768 by default with TLS 1.3 clients that offer it. Certificates are still classical. Cloudflare plans post-quantum authentication through Merkle Tree Certificates, with the first expected in early 2027.

## Official statements

- [Building a certificate authority for the whole Internet](<https://blog.cloudflare.com/cloudflare-certificate-authority/>) · 2026-09-29 · Target 2027
- [Post-quantum cryptography &#40;PQC&#41; · Cloudflare SSL/TLS docs](<https://developers.cloudflare.com/ssl/post-quantum-cryptography/>) · read 2026-12-03
