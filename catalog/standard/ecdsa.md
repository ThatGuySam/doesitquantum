---
schema_version: 3
id: ecdsa
name: ECDSA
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
  status: not-pq
  since_version: null
  algorithm: ECDSA
  note: NIST IR 8547 identifies ECDSA as vulnerable to Shor’s algorithm. NIST schedules ECDSA deprecation after 2030 and disallowance under its standards after 2035.
  sources:
    - url: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=10
      title: NIST IR 8547, Transition to Post-Quantum Cryptography Standards
      published: '2026-10-27'
      accessed: '2026-12-05'
      quote: vulnerable to Shor’s Algorithm
    - url: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=22
      title: NIST IR 8547 Table 2
      published: '2026-10-27'
      accessed: '2026-12-07'
      quote: "ECDSA Deprecated after 2030 ≥ 112 bits of classical security strength [FIPS186] Disallowed after 2035"
summary: This algorithm does not support post-quantum signatures.
last_verified: '2026-12-09'
confidence: primary
description: An elliptic-curve algorithm for generating and verifying digital signatures.
description_source: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=10
latest_known_version: null
latest_known_version_source: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=10
latest_known_version_checked: '2026-12-09'
status_changed: '2026-12-05'
applicability:
  value: applicable
  reason_code: direct
  reason: This public-key algorithm is used to sign and verify messages.
aliases: []
---

This algorithm does not support post-quantum signatures.

NIST IR 8547 identifies ECDSA as vulnerable to Shor’s algorithm. NIST schedules ECDSA deprecation after 2030 and disallowance under its standards after 2035.
