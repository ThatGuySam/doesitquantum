---
schema_version: 3
id: rsa
name: RSA
kind: algorithm
ecosystem: standard
vendor: null
parent: null
uses_public_key_crypto: 'yes'
key_exchange:
  status: not-pq
  since_version: null
  algorithm: RSA
  note: NIST IR 8547 identifies RSA key establishment and signatures as vulnerable to Shor’s algorithm. NIST will deprecate both uses after 2030 and disallow them under its standards after 2035.
  sources:
    - url: https://www.rfc-editor.org/rfc/rfc8017.html#section-6
      title: IETF RFC 8017, Section 6
      published: null
      accessed: '2026-12-05'
      quote: encryption schemes and signature schemes
    - url: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=11
      title: NIST IR 8547, Transition to Post-Quantum Cryptography Standards
      published: '2026-10-27'
      accessed: '2026-12-05'
      quote: vulnerable to Shor’s Algorithm
    - url: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=24
      title: "NIST IR 8547, RSA key establishment"
      published: '2026-10-27'
      accessed: '2026-12-21'
      quote: "Deprecated after 2030"
    - url: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=24
      title: "NIST IR 8547, RSA key establishment"
      published: '2026-10-27'
      accessed: '2026-12-21'
      quote: "Disallowed after 2035"
signatures:
  status: not-pq
  since_version: null
  algorithm: RSA
  note: NIST IR 8547 identifies RSA key establishment and signatures as vulnerable to Shor’s algorithm. NIST will deprecate both uses after 2030 and disallow them under its standards after 2035.
  sources:
    - url: https://www.rfc-editor.org/rfc/rfc8017.html#section-8
      title: IETF RFC 8017, Section 8
      published: null
      accessed: '2026-12-05'
      quote: RSASSA-PSS is different from other RSA-based signature schemes
    - url: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=10
      title: NIST IR 8547, Transition to Post-Quantum Cryptography Standards
      published: '2026-10-27'
      accessed: '2026-12-05'
      quote: vulnerable to Shor’s Algorithm
    - url: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=22
      title: "NIST IR 8547, RSA signatures"
      published: '2026-10-27'
      accessed: '2026-12-21'
      quote: "Deprecated after 2030"
    - url: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf#page=22
      title: "NIST IR 8547, RSA signatures"
      published: '2026-10-27'
      accessed: '2026-12-21'
      quote: "Disallowed after 2035"
summary: This algorithm does not support post-quantum encryption or signatures.
last_verified: '2026-12-21'
confidence: primary
description: A public-key algorithm based on integer factorization for encryption and digital signatures.
description_source: https://www.rfc-editor.org/rfc/rfc8017.html#section-6
latest_known_version: null
latest_known_version_source: https://www.rfc-editor.org/rfc/rfc8017.html#section-6
latest_known_version_checked: '2026-12-09'
status_changed: '2026-12-05'
applicability:
  value: applicable
  reason_code: direct
  reason: RSA defines public-key encryption and digital signatures.
aliases: []
---

This algorithm does not support post-quantum encryption or signatures.

NIST IR 8547 identifies RSA key establishment and signatures as vulnerable to Shor’s algorithm. NIST will deprecate both uses after 2030 and disallow them under its standards after 2035.
