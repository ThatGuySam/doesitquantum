---
schema_version: 3
id: ml-dsa
name: ML-DSA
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
  algorithm: ML-DSA
  note: NIST standardized ML-DSA in FIPS 204 in August 2024.
  sources:
    - url: https://csrc.nist.gov/pubs/fips/204/final
      title: FIPS 204, Module-Lattice-Based Digital Signature Standard
      published: '2024-08-13'
      accessed: '2026-12-05'
      quote: ML-DSA is believed to be secure, even against adversaries in possession of a large-scale quantum computer.
summary: Post-quantum algorithm
last_verified: '2026-12-09'
confidence: primary
description: A module-lattice algorithm for generating and verifying digital signatures.
description_source: https://csrc.nist.gov/pubs/fips/204/final
latest_known_version: null
latest_known_version_source: https://csrc.nist.gov/pubs/fips/204/final
latest_known_version_checked: '2026-12-09'
status_changed: '2026-12-05'
applicability:
  value: applicable
  reason_code: direct
  reason: This public-key algorithm is used to sign and verify messages.
aliases: []
---

Post-quantum algorithm

NIST standardized ML-DSA in FIPS 204 in August 2024.
