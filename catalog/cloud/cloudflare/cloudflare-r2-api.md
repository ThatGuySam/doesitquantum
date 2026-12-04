---
schema_version: 2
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
last_verified: "2026-12-03"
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
  accessed: '2026-12-03'
  quote: https://<ACCOUNT_ID>.r2.cloudflarestorage.com endpoint.
  id: key-exchange-1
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
---

Check the account-specific S3 API endpoint separately from the documented public bucket edge.
