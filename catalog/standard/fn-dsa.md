---
schema_version: 3
id: fn-dsa
name: FN-DSA (Falcon)
kind: algorithm
ecosystem: standard
vendor: null
parent: null
uses_public_key_crypto: 'yes'
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ''
  sources: []
signatures:
  status: pq-default
  since_version: null
  algorithm: FN-DSA (Falcon)
  note: NIST selected Falcon for FIPS 206. The standard is in development as of this review.
  sources:
    - url: https://csrc.nist.gov/pqc-standardization
      title: NIST Post-Quantum Cryptography Standardization
      published: null
      accessed: '2026-12-05'
      quote: FALCON was also selected and will be published in FIPS 206 (in development).
summary: Post-quantum algorithm
last_verified: '2026-12-09'
confidence: primary
description: A lattice-based digital signature algorithm derived from the Falcon submission.
description_source: https://csrc.nist.gov/pqc-standardization
latest_known_version: null
latest_known_version_source: https://csrc.nist.gov/pqc-standardization
latest_known_version_checked: '2026-12-09'
status_changed: '2026-12-05'
applicability:
  value: applicable
  reason_code: direct
  reason: This public-key algorithm is used to sign and verify messages.
aliases: []
---

Post-quantum algorithm

NIST selected Falcon for FIPS 206. The standard is in development as of this review.
