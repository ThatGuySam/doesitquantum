---
schema_version: 3
id: hqc
name: HQC
kind: algorithm
ecosystem: standard
vendor: null
parent: null
uses_public_key_crypto: 'yes'
key_exchange:
  status: pq-default
  since_version: null
  algorithm: HQC
  note: NIST selected HQC in March 2025. Its standard is in development as of this review.
  sources:
    - url: https://csrc.nist.gov/news/2025/hqc-announced-as-a-4th-round-selection
      title: NIST HQC standardization selection
      published: '2025-03-11'
      accessed: '2026-12-05'
      quote: HQC will be the second PQC key-encapsulation mechanism (KEM), following ML-KEM.
    - url: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=11
      title: NIST IR 8547, Transition to Post-Quantum Cryptography Standards
      published: '2026-10-27'
      accessed: '2026-12-05'
      quote: specifies HQC-KEM is under development.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ''
  sources: []
summary: Post-quantum algorithm
last_verified: '2026-12-09'
confidence: primary
description: A code-based key-encapsulation mechanism intended to complement ML-KEM.
description_source: https://csrc.nist.gov/news/2025/hqc-announced-as-a-4th-round-selection
latest_known_version: null
latest_known_version_source: https://csrc.nist.gov/news/2025/hqc-announced-as-a-4th-round-selection
latest_known_version_checked: '2026-12-09'
status_changed: '2026-12-05'
applicability:
  value: applicable
  reason_code: direct
  reason: This public-key algorithm is used to establish shared secrets.
aliases: []
---

Post-quantum algorithm

NIST selected HQC in March 2025. Its standard is in development as of this review.
