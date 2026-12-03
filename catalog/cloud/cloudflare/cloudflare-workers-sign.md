---
schema_version: 1
id: "cloudflare-workers-sign"
name: "Workers Web Crypto signing"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: "cloudflare"
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This entry covers only the named cryptographic operation."
  sources:
    - url: "https://developers.cloudflare.com/changelog/post/2026-09-28-webcrypto-modern-algorithms/"
      title: "Web Crypto adds ML-KEM and ML-DSA support · Changelog"
      published: "2026-10-01"
      accessed: "2026-12-03"
      quote: "ML-DSA signs and verifies data."
signatures:
  status: "pq-opt-in"
  since_version: "2026-10-01 (webcrypto_modern_algorithms)"
  algorithm: "ML-DSA-44/65/87"
  note: ""
  sources:
    - url: "https://developers.cloudflare.com/changelog/post/2026-09-28-webcrypto-modern-algorithms/"
      title: "Web Crypto adds ML-KEM and ML-DSA support · Changelog"
      published: "2026-10-01"
      accessed: "2026-12-03"
      quote: "ML-DSA signs and verifies data."
summary: "Enable webcrypto_modern_algorithms and explicitly choose an ML-DSA signing key."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "customer-configured"
effective: "webcrypto_modern_algorithms"
docs_url: "https://developers.cloudflare.com/changelog/post/2026-09-28-webcrypto-modern-algorithms/"
docs_title: "Web Crypto adds ML-KEM and ML-DSA support · Changelog"
how_to_check: "Enable webcrypto_modern_algorithms and explicitly choose an ML-DSA signing key."
---

Enable webcrypto_modern_algorithms and explicitly choose an ML-DSA signing key.
