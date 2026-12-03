---
schema_version: 1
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
      quote: "Key agreement \u2705 X25519MLKEM768"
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
      quote: "Signatures \U0001F4DD Planned via Merkle Tree Certificates"
summary: "Use a modern TLS 1.3 client on a proxied hostname."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "provider-managed"
console_url: "https://dash.cloudflare.com/?to=/:account/:zone/ssl-tls/edge-certificates"
docs_url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/"
how_to_check: "Confirm the hostname is proxied and test it with a TLS 1.3 client."
---

Use a modern TLS 1.3 client on a proxied hostname.
