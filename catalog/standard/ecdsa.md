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
  note: NIST IR 8547 identifies ECDSA as vulnerable to Shor’s algorithm.
  sources:
  - url: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=10
    title: NIST IR 8547, Transition to Post-Quantum Cryptography Standards
    published: '2026-10-27'
    accessed: '2026-12-05'
    quote: vulnerable to Shor’s Algorithm
summary: This algorithm does not support post-quantum signatures.
last_verified: '2026-12-05'
confidence: primary
description: An elliptic-curve algorithm for generating and verifying digital signatures.
description_source: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=10
latest_known_version: null
latest_known_version_source: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=10
latest_known_version_checked: '2026-12-05'
status_changed: '2026-12-05'
applicability:
  value: applicable
  reason_code: direct
  reason: This public-key algorithm is used to sign and verify messages.
aliases: []
---

This algorithm does not support post-quantum signatures.

NIST IR 8547 identifies ECDSA as vulnerable to Shor’s algorithm.
