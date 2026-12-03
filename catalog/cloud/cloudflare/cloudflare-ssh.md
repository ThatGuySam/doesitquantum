---
schema_version: 1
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
last_verified: "2026-12-03"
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
---

Use compatible SSH endpoints on both sides of the Access proxy.

## Official statements

- [PQC in Cloudflare products · Cloudflare SSL/TLS docs](<https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/>) · read 2026-12-03
