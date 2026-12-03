---
schema_version: 1
id: "github-https"
name: "GitHub Git over HTTPS and REST API"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "GitHub"
parent: "github"
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "github.com and api.github.com negotiated plain X25519 and refused a hybrid-only offer. One client, one day; re-test before relying on it."
  sources:
    - url: "https://github.com/"
      title: "Observed handshake from one Linux client (OpenSSL 3.6.5): default handshake negotiated X25519; a hybrid-only offer was refused"
      published: null
      accessed: "2026-12-02"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "ECDSA P-256 certificate."
  sources:
    - url: "https://github.com/"
      title: "Observed handshake from one Linux client (OpenSSL 3.6.5): ecdsa_secp256r1_sha256 signature"
      published: null
      accessed: "2026-12-02"
summary: "When last checked, HTTPS to GitHub was classical. Git over SSH was hybrid."
last_verified: "2026-12-03"
confidence: "observed"
responsibility: "provider-managed"
check:
  - kind: "tls"
    host: "github.com"
    port: 443
  - kind: "tls"
    host: "api.github.com"
    port: 443
---

When last checked, HTTPS to GitHub was classical. Git over SSH was hybrid.
