---
schema_version: 3
description: ML-KEM-768 is the middle parameter set of the FIPS 203 key encapsulation mechanism.
description_source: https://csrc.nist.gov/pubs/fips/203/final
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: ML-KEM-768 is the middle parameter set of the FIPS 203 key encapsulation mechanism.
aliases: []
id: ml-kem-768
name: ML-KEM-768
kind: algorithm
ecosystem: standard
vendor: NIST
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: pq-default
  algorithm: ML-KEM-768
  note: FIPS 203 defines ML-KEM-768 as a Module-LWE-based key encapsulation parameter set.
  since_version: null
  sources:
    - url: https://csrc.nist.gov/pubs/fips/203/final
      title: ML-KEM-768 upstream source
      published: null
      accessed: 2026-12-10
      quote: ML-KEM-512, ML-KEM-768, and ML-KEM-1024
signatures:
  status: not-applicable
  algorithm: null
  note: ""
  since_version: null
  sources: []
summary: Post-quantum algorithm
last_verified: 2026-12-10
confidence: primary
dependencies:
  - target: standard/ml-kem
    basis: declared
    phase: runtime
    usage: possible
    constraint: ML-KEM-768 parameter set of FIPS 203 ML-KEM
    source: https://csrc.nist.gov/pubs/fips/203/final
---

ML-KEM-768 is the middle parameter set of the FIPS 203 key encapsulation mechanism.
