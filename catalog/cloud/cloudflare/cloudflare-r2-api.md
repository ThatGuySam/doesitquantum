---
schema_version: 1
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
confidence: "unverified"
responsibility: "provider-managed"
docs_url: "https://developers.cloudflare.com/r2/api/s3/api/"
docs_title: "S3 API compatibility · Cloudflare R2 docs"
how_to_check: "Check the account-specific S3 API endpoint separately from the documented public bucket edge."
---

Check the account-specific S3 API endpoint separately from the documented public bucket edge.
