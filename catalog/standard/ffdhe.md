---
schema_version: 3
id: ffdhe
name: Finite-field Diffie–Hellman
kind: algorithm
ecosystem: standard
vendor: null
parent: null
uses_public_key_crypto: 'yes'
key_exchange:
  status: not-pq
  since_version: null
  algorithm: Finite-field Diffie–Hellman
  note: NIST IR 8547 identifies finite-field Diffie–Hellman schemes as vulnerable to Shor’s algorithm. Table 4 schedules deprecation after 2030 and disallows these schemes under NIST guidelines after 2035.
  sources:
    - url: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=11
      title: NIST IR 8547, Transition to Post-Quantum Cryptography Standards
      published: '2026-10-27'
      accessed: '2026-12-05'
      quote: finite fields and elliptic curves, including several variations of Diffie-Hellman
    - url: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=11
      title: NIST IR 8547, Transition to Post-Quantum Cryptography Standards
      published: '2026-10-27'
      accessed: '2026-12-05'
      quote: vulnerable to Shor’s Algorithm
    - url: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=20
      title: NIST IR 8547 transition schedule and Table 4
      published: '2026-10-27'
      accessed: '2026-12-27'
      quote: "NIST will deprecate quantum-vulnerable public-key cryptography after 2030 and disallow its use under NIST standards and guidelines after 2035."
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ''
  sources: []
summary: This algorithm does not support post-quantum encryption.
last_verified: '2026-12-27'
confidence: primary
description: A Diffie–Hellman key-agreement scheme that operates over a finite field.
description_source: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=11
latest_known_version: null
latest_known_version_source: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=11
latest_known_version_checked: '2026-12-09'
status_changed: '2026-12-05'
applicability:
  value: applicable
  reason_code: direct
  reason: This public-key algorithm is used to establish shared secrets.
aliases: []
---

This algorithm does not support post-quantum encryption.

NIST IR 8547 identifies finite-field Diffie–Hellman schemes as vulnerable to Shor’s algorithm. Table 4 schedules deprecation after 2030 and disallows these schemes under NIST guidelines after 2035.
