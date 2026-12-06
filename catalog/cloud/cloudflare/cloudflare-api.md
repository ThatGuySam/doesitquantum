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
  note: "API Tracker also observed X25519MLKEM768 at api.cloudflare.com on December 5, 2026, using a forced hybrid group offer. The observation confirms support for that offer."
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
    - url: https://apitracker.io/research/post-quantum/archive/2026-12-05/apis.csv
      title: "API Tracker by Apideck · 2026-12-05 CSV"
      published: "2026-12-05"
      accessed: "2026-12-05"
      quote: "2,Cloudflare,cloudflare,api.cloudflare.com,ready,TLSv1.3,X25519MLKEM768,ECDSA P-256,,2026-12-05"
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
list_credits:
  apideck-post-quantum:
    name: API Tracker by Apideck
    publisher: Apideck
    url: https://apitracker.io/post-quantum
    license: CC BY 4.0
    license_url: https://creativecommons.org/licenses/by/4.0/
    terms_url: https://apitracker.io/post-quantum#cite-title
    notice: © 2026 API Tracker. An Apideck product. Product names and trademarks belong to their owners.
    snapshot:
      url: https://apitracker.io/research/post-quantum/archive/2026-12-05/apis.csv
      date: "2026-12-05"
      sha256: 04beaa6ff79a0ddd8d89c3297be57349c80b2266fb2925bcd6d67940c0744333
    record:
      key: api.cloudflare.com
      scope: "Inbound TLS key exchange at api.cloudflare.com:443"
      accessed: "2026-12-05"
      observed: "2026-12-05"
      method: "Apideck offers three hybrid groups individually on TLS port 443 and uses a normal handshake if none succeeds."
      normalization: "Selected one host row. Parsed rank as an integer and mapped lastSeen to observed. Preserved the empty stale marker and the remaining CSV values."
      fields:
        rank: 2
        name: "Cloudflare"
        slug: "cloudflare"
        host: "api.cloudflare.com"
        status: "ready"
        protocol: "TLSv1.3"
        group: "X25519MLKEM768"
        cert: "ECDSA P-256"
        stale: ""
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
- url: https://apitracker.io/research/post-quantum/archive/2026-12-05/apis.csv
  title: "API Tracker by Apideck · 2026-12-05 CSV"
  published: "2026-12-05"
  accessed: "2026-12-05"
  quote: "2,Cloudflare,cloudflare,api.cloudflare.com,ready,TLSv1.3,X25519MLKEM768,ECDSA P-256,,2026-12-05"
  id: apideck-2026-12-05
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
    note: "Cloudflare documents hybrid key exchange for compatible clients. Apideck's December 5 forced offer corroborates hybrid group support."
    basis: primary
    since_version: null
    algorithm: X25519MLKEM768
    source_refs:
    - key-exchange-1
    - apideck-2026-12-05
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

## List credits

- [API Tracker by Apideck](<https://apitracker.io/post-quantum>) · [Snapshot 2026-12-05](<https://apitracker.io/research/post-quantum/archive/2026-12-05/apis.csv>) · [CC BY 4.0](<https://creativecommons.org/licenses/by/4.0/>) · [Publisher terms](<https://apitracker.io/post-quantum#cite-title>) · © 2026 API Tracker. An Apideck product. Product names and trademarks belong to their owners. · Selected one host row. Parsed rank as an integer and mapped lastSeen to observed. Preserved the empty stale marker and the remaining CSV values.

## Official statements

- [Post-quantum cryptography &#40;PQC&#41; · Cloudflare SSL/TLS docs](<https://developers.cloudflare.com/ssl/post-quantum-cryptography/>) · read 2026-12-03
