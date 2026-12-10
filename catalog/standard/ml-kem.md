---
schema_version: 3
id: ml-kem
name: ML-KEM
kind: algorithm
ecosystem: standard
vendor: null
parent: null
uses_public_key_crypto: 'yes'
key_exchange:
  status: pq-default
  since_version: null
  algorithm: ML-KEM
  note: NIST standardized ML-KEM in FIPS 203 in August 2024.
  sources:
    - url: https://csrc.nist.gov/pubs/fips/203/final
      title: FIPS 203, Module-Lattice-Based Key-Encapsulation Mechanism Standard
      published: '2024-08-13'
      accessed: '2026-12-05'
      quote: ML-KEM is believed to be secure, even against adversaries who possess a quantum computer.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ''
  sources: []
summary: Post-quantum algorithm
last_verified: '2026-12-09'
confidence: primary
description: A module-lattice key-encapsulation mechanism for establishing a shared secret.
description_source: https://csrc.nist.gov/pubs/fips/203/final
latest_known_version: null
latest_known_version_source: https://csrc.nist.gov/pubs/fips/203/final
latest_known_version_checked: '2026-12-09'
status_changed: '2026-12-05'
applicability:
  value: applicable
  reason_code: direct
  reason: This public-key algorithm is used to establish shared secrets.
aliases: []
---

Post-quantum algorithm

NIST standardized ML-KEM in FIPS 203 in August 2024.
