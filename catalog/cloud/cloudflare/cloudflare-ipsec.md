---
schema_version: 1
id: "cloudflare-ipsec"
name: "IPsec private connectivity (IKEv2)"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: "cloudflare"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-KEM-768/1024 + DH group 20"
  note: ""
  sources:
    - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-and-zero-trust/"
      title: "Post-quantum cryptography in Cloudflare One · Cloudflare SSL/TLS docs"
      published: null
      accessed: "2026-12-03"
      quote: "supports post-quantum key agreement with compatible third-party network devices using standard IKEv2"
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
summary: "Configure compatible IKEv2 proposals at the branch connector and Cloudflare."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "shared"
responsibility_note: "Cloudflare operates its endpoint. A compatible third-party VPN device must be configured by the customer."
docs_url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-and-zero-trust/"
docs_title: "Post-quantum cryptography in Cloudflare One · Cloudflare SSL/TLS docs"
how_to_check: "Configure compatible IKEv2 proposals at the branch connector and Cloudflare."
statement_hosts:
  - "blog.cloudflare.com"
statements:
  - url: "https://blog.cloudflare.com/post-quantum-ipsec/"
    title: "Post-quantum encryption for Cloudflare IPsec is generally available"
    publisher: "Cloudflare"
    published: "2026-04-30"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "To advance that goal, we’ve made post-quantum encryption in Cloudflare IPsec generally available."
---

Configure compatible IKEv2 proposals at the branch connector and Cloudflare.

## Official statements

- [Post-quantum encryption for Cloudflare IPsec is generally available](<https://blog.cloudflare.com/post-quantum-ipsec/>) · 2026-04-30
