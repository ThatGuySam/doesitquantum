---
schema_version: 3
id: slh-dsa
name: SLH-DSA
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
  algorithm: SLH-DSA
  note: NIST standardized SLH-DSA in FIPS 205 in August 2024.
  sources:
    - url: https://csrc.nist.gov/pubs/fips/205/final
      title: FIPS 205, Stateless Hash-Based Digital Signature Standard
      published: '2024-08-13'
      accessed: '2026-12-05'
      quote: This standard specifies the stateless hash-based digital signature algorithm (SLH-DSA).
    - url: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=10
      title: NIST IR 8547, Transition to Post-Quantum Cryptography Standards
      published: '2026-10-27'
      accessed: '2026-12-05'
      quote: FIPS 204 and 205 each specify quantum-resistant digital signature schemes.
summary: Post-quantum algorithm
last_verified: '2026-12-09'
confidence: primary
description: A stateless hash-based digital signature algorithm derived from SPHINCS+.
description_source: https://csrc.nist.gov/pubs/fips/205/final
latest_known_version: null
latest_known_version_source: https://csrc.nist.gov/pubs/fips/205/final
latest_known_version_checked: '2026-12-09'
status_changed: '2026-12-05'
applicability:
  value: applicable
  reason_code: direct
  reason: This public-key algorithm is used to sign and verify messages.
aliases: []
---

Post-quantum algorithm

NIST standardized SLH-DSA in FIPS 205 in August 2024.
