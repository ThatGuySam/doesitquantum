---
schema_version: 3
description: The Cloudflare API lets software manage Cloudflare accounts and resources.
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
id: "cloudflare-api"
name: "Cloudflare API TLS"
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
    - url: "https://api.cloudflare.com/"
      title: "observed handshake"
      published: "2026-12-03"
      accessed: "2026-12-03"
      quote: "Negotiated TLS1.3 group: X25519MLKEM768"
    - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/"
      title: "PQC in Cloudflare products · Cloudflare SSL/TLS docs"
      published: null
      accessed: "2026-12-03"
      quote: "The Cloudflare API and dashboard."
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
    - url: "https://api.cloudflare.com/"
      title: "observed handshake"
      published: "2026-12-03"
      accessed: "2026-12-03"
      quote: "Signature type: ecdsa_secp256r1_sha256"
summary: "Use a TLS 1.3 client with hybrid key exchange for api.cloudflare.com."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "provider-managed"
check:
  - kind: "tls"
    host: "api.cloudflare.com"
    port: 443
docs_url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/"
docs_title: "PQC in Cloudflare products · Cloudflare SSL/TLS docs"
how_to_check: "Use a TLS 1.3 client with hybrid key exchange for api.cloudflare.com."
statements:
  - url: "https://developers.cloudflare.com/ssl/post-quantum-cryptography/"
    title: "Post-quantum cryptography (PQC) · Cloudflare SSL/TLS docs"
    publisher: "Cloudflare"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Cloudflare post-quantum key agreements are only supported in protocols based on TLS 1.3 (including HTTP/3)."
headline_scope: tls
scope_sources:
- url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/
  title: PQC in Cloudflare products · Cloudflare SSL/TLS docs
  published: null
  accessed: '2026-12-03'
  quote: Key agreement ✅ X25519MLKEM768
  id: key-exchange-1
- url: https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-cloudflare-products/
  title: PQC in Cloudflare products · Cloudflare SSL/TLS docs
  published: null
  accessed: '2026-12-03'
  quote: Signatures 📝 Planned via Merkle Tree Certificates
  id: signatures-1
- url: https://api.cloudflare.com/
  title: observed handshake
  published: '2026-12-03'
  accessed: '2026-12-03'
  quote: 'Signature type: ecdsa_secp256r1_sha256'
  id: signatures-2
scopes:
- id: tls
  label: Cloudflare API HTTPS listener
  operation: tls
  plane: data
  applies_when: Use a TLS 1.3 client with hybrid key exchange for api.cloudflare.com.
  roles:
  - server
  role_coverage: complete
  role_source_refs:
  - key-exchange-1
  - signatures-1
  - signatures-2
  claims:
  - role: server
    capability: key_exchange
    status: pq-default
    note: Use a TLS 1.3 client with hybrid key exchange for api.cloudflare.com.
    basis: primary
    since_version: null
    algorithm: X25519MLKEM768
    source_refs:
    - key-exchange-1
  - role: server
    capability: signatures
    status: not-pq
    note: Use a TLS 1.3 client with hybrid key exchange for api.cloudflare.com.
    basis: primary
    since_version: null
    algorithm: null
    source_refs:
    - signatures-1
    - signatures-2
  dependency_review:
    key_exchange: unreviewed
    signatures: unreviewed
  requirements: []
---

Use a TLS 1.3 client with hybrid key exchange for api.cloudflare.com.

## Official statements

- [Post-quantum cryptography &#40;PQC&#41; · Cloudflare SSL/TLS docs](<https://developers.cloudflare.com/ssl/post-quantum-cryptography/>) · read 2026-12-03
