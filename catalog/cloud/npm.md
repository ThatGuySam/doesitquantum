---
schema_version: 1
id: "npm"
name: "npm public registry TLS and registry package signatures"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "GitHub"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "registry.npmjs.org negotiated TLS 1.2 with X25519 and refused a TLS 1.3 handshake from the test client. One client, one day; re-test before relying on it."
  sources:
    - url: "https://registry.npmjs.org/"
      title: "Observed handshake from one Linux client (OpenSSL 3.6.5): TLS 1.2 with X25519; TLS 1.3 offer refused"
      published: null
      accessed: "2026-12-02"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "ECDSA P-256 certificate."
  sources:
    - url: "https://registry.npmjs.org/"
      title: "Observed handshake from one Linux client (OpenSSL 3.6.5): ecdsa_secp256r1_sha256 signature"
      published: null
      accessed: "2026-12-02"
summary: "When last checked, the registry endpoint was classical. Nothing a user can change."
last_verified: "2026-12-03"
confidence: "observed"
responsibility: "provider-managed"
check:
  - kind: "tls"
    host: "registry.npmjs.org"
    port: 443
docs_url: "https://docs.npmjs.com/cli/v11/using-npm/registry/"
docs_title: "npm registry documentation"
---

When last checked, the registry endpoint was classical. Nothing a user can change.
