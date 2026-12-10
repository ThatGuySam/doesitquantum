---
schema_version: 3
description: R2 exposes an API compatible with the Amazon S3 object storage API.
description_source: https://developers.cloudflare.com/r2/api/s3/api/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "cloudflare-r2-api"
name: "R2 account S3-compatible endpoint"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: "cloudflare"
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The bucket API is a distinct endpoint from a public bucket hostname."
  sources:
    - url: "https://developers.cloudflare.com/r2/api/s3/api/"
      title: "S3 API compatibility · Cloudflare R2 docs"
      published: null
      accessed: "2026-12-03"
      quote: "https://<ACCOUNT_ID>.r2.cloudflarestorage.com endpoint."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Check the account-specific S3 API endpoint separately from the documented public bucket edge."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
docs_url: "https://developers.cloudflare.com/r2/api/s3/api/"
docs_title: "S3 API compatibility · Cloudflare R2 docs"
how_to_check: "Check the account-specific S3 API endpoint separately from the documented public bucket edge."
headline_scope: tls
scope_sources:
  - url: https://developers.cloudflare.com/r2/api/s3/api/
    title: S3 API compatibility · Cloudflare R2 docs
    published: null
    accessed: 2026-12-03
    quote: https://<ACCOUNT_ID>.r2.cloudflarestorage.com endpoint.
    id: key-exchange-1
  - id: trace-provider-2
    url: https://cb031a832f44726753d6267436f3b414.r2.cloudflarestorage.com/
    title: cb031a832f44726753d6267436f3b414.r2.cloudflarestorage.com:443 · hostname-verified TLS sample
    published: null
    accessed: 2026-12-10
    quote: "Negotiated TLS1.3 group: X25519MLKEM768"
  - id: trace-provider-3
    url: https://cb031a832f44726753d6267436f3b414.r2.cloudflarestorage.com/
    title: cb031a832f44726753d6267436f3b414.r2.cloudflarestorage.com:443 · hostname-verified TLS sample
    published: null
    accessed: 2026-12-10
    quote: "Signature Algorithm: ecdsa-with-SHA256"
scopes:
  - id: tls
    label: Account-specific R2 S3 API HTTPS
    operation: tls
    plane: data
    applies_when: Check the account-specific S3 API endpoint separately from the documented public bucket edge.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: server
        capability: key_exchange
        status: unknown
        note: The S3-compatible endpoint is documented. Its negotiated group remains unverified.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: cb031a832f44726753d6267436f3b414.r2.cloudflarestorage.com TLS key exchange
    operation: tls
    plane: data
    applies_when: "TLS 1.3 sample at cb031a832f44726753d6267436f3b414.r2.cloudflarestorage.com:443 at 2026-12-10T14:54:00Z. Negotiated TLS1.3 group: X25519MLKEM768. The client offered X25519MLKEM768, X25519 and P-256. Other client offers or endpoints can select different algorithms."
    roles:
      - server
    role_coverage: partial
    role_source_refs:
      - trace-provider-2
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: supplier-1
        role: server
        capability: key_exchange
        group: transport
        target: standard/x25519mlkem768
        version_constraint: Observed with OpenSSL 3.6.5 on 2026-12-10
        applies_when: "TLS 1.3 sample at cb031a832f44726753d6267436f3b414.r2.cloudflarestorage.com:443 at 2026-12-10T14:54:00Z. Negotiated TLS1.3 group: X25519MLKEM768. The client offered X25519MLKEM768, X25519 and P-256. Other client offers or endpoints can select different algorithms."
        feature: cb031a832f44726753d6267436f3b414.r2.cloudflarestorage.com TLS key exchange
        source_refs:
          - trace-provider-2
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
  - id: trace-3
    label: cb031a832f44726753d6267436f3b414.r2.cloudflarestorage.com TLS authentication
    operation: tls
    plane: data
    applies_when: "TLS 1.3 sample at cb031a832f44726753d6267436f3b414.r2.cloudflarestorage.com:443 at 2026-12-10T14:54:00Z. Signature Algorithm: ecdsa-with-SHA256. Peer signature type: ecdsa_secp256r1_sha256. Leaf SHA-256 fingerprint 9B:4A:B5:C0:D3:D7:B9:6B:77:D3:04:A9:93:AF:5A:C7:2C:36:7F:41:57:17:D6:B8:08:02:B6:EA:B6:38:F9:F9. Other client offers or endpoints can select different algorithms."
    roles:
      - server
    role_coverage: partial
    role_source_refs:
      - trace-provider-3
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: supplier-1
        role: server
        capability: signatures
        group: transport
        target: standard/ecdsa
        version_constraint: Observed with OpenSSL 3.6.5 on 2026-12-10
        applies_when: "TLS 1.3 sample at cb031a832f44726753d6267436f3b414.r2.cloudflarestorage.com:443 at 2026-12-10T14:54:00Z. Signature Algorithm: ecdsa-with-SHA256. Peer signature type: ecdsa_secp256r1_sha256. Leaf SHA-256 fingerprint 9B:4A:B5:C0:D3:D7:B9:6B:77:D3:04:A9:93:AF:5A:C7:2C:36:7F:41:57:17:D6:B8:08:02:B6:EA:B6:38:F9:F9. Other client offers or endpoints can select different algorithms."
        feature: cb031a832f44726753d6267436f3b414.r2.cloudflarestorage.com TLS authentication
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
---

Check the account-specific S3 API endpoint separately from the documented public bucket edge.
