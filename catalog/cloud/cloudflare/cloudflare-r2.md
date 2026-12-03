---
schema_version: 1
id: "cloudflare-r2"
name: "R2 public bucket viewer TLS"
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
    - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/"
      title: "PQC in Cloudflare products · Cloudflare SSL/TLS docs"
      published: null
      accessed: "2026-12-03"
      quote: "R2 public buckets"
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
summary: "Use a hybrid-capable client for public buckets and verify the S3-compatible account endpoint separately."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "provider-managed"
docs_url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/"
how_to_check: "Use a hybrid-capable client for public buckets and verify the S3-compatible account endpoint separately."
statements:
  - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/"
    title: "Post-quantum cryptography (PQC) · Cloudflare SSL/TLS docs"
    publisher: "Cloudflare"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Cloudflare post-quantum key agreements are only supported in protocols based on TLS 1.3 (including HTTP/3)."
---

Use a hybrid-capable client for public buckets and verify the S3-compatible account endpoint separately.

## Official statements

- [Post-quantum cryptography &#40;PQC&#41; · Cloudflare SSL/TLS docs](<https://developers.cloudflare.com/ssl/post-quantum-cryptography/>) · read 2026-12-03
