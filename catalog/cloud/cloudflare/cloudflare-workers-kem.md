---
schema_version: 1
id: "cloudflare-workers-kem"
name: "Workers Web Crypto key encapsulation"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: "cloudflare"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "2026-10-01 (webcrypto_modern_algorithms)"
  algorithm: "ML-KEM-768/1024"
  note: ""
  sources:
    - url: "https://developers.cloudflare.com/changelog/post/2026-09-28-webcrypto-modern-algorithms/"
      title: "Web Crypto adds ML-KEM and ML-DSA support · Changelog"
      published: "2026-10-01"
      accessed: "2026-12-03"
      quote: "The Workers Web Crypto API now supports ML-KEM-768, ML-KEM-1024, ML-DSA-44, ML-DSA-65, and ML-DSA-87."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This entry covers only the named cryptographic operation."
  sources:
    - url: "https://developers.cloudflare.com/changelog/post/2026-09-28-webcrypto-modern-algorithms/"
      title: "Web Crypto adds ML-KEM and ML-DSA support · Changelog"
      published: "2026-10-01"
      accessed: "2026-12-03"
      quote: "ML-KEM establishes shared secrets"
summary: "Enable webcrypto_modern_algorithms and invoke the KEM API in the Worker."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "customer-configured"
effective: "webcrypto_modern_algorithms"
docs_url: "https://developers.cloudflare.com/changelog/post/2026-09-28-webcrypto-modern-algorithms/"
docs_title: "Web Crypto adds ML-KEM and ML-DSA support · Changelog"
how_to_check: "Enable webcrypto_modern_algorithms and invoke the KEM API in the Worker."
statements:
  - url: "https://developers.cloudflare.com/changelog/post/2026-09-28-webcrypto-modern-algorithms/"
    title: "Web Crypto adds ML-KEM and ML-DSA support · Changelog"
    publisher: "Cloudflare"
    published: "2026-10-01"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "The Workers Web Crypto API now supports ML-KEM-768, ML-KEM-1024, ML-DSA-44, ML-DSA-65, and ML-DSA-87."
---

Enable webcrypto_modern_algorithms and invoke the KEM API in the Worker.

## Official statements

- [Web Crypto adds ML-KEM and ML-DSA support · Changelog](<https://developers.cloudflare.com/changelog/post/2026-09-28-webcrypto-modern-algorithms/>) · 2026-10-01
