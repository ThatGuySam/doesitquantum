---
schema_version: 3
id: ssh-mldsa87-p384
name: ssh-mldsa87-p384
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
  algorithm: ssh-mldsa87-p384
  note: The IETF document is a working-group Internet-Draft (revision 01).
  sources:
    - url: https://datatracker.ietf.org/doc/html/draft-ietf-sshm-composite-sigs-01#section-4.1.2
      title: IETF draft-ietf-sshm-composite-sigs-01, Section 4.1.2
      published: '2026-11-17'
      accessed: '2026-12-05'
      quote: The public keys from the ML-DSA and ECDSA key generation algorithms
summary: 'Hybrid: post-quantum combined with a classical algorithm'
last_verified: '2026-12-09'
confidence: primary
description: An SSH composite signature scheme combining P-384 ECDSA with ML-DSA-87.
description_source: https://datatracker.ietf.org/doc/html/draft-ietf-sshm-composite-sigs-01#section-4.1.2
latest_known_version: '01'
latest_known_version_source: https://datatracker.ietf.org/doc/html/draft-ietf-sshm-composite-sigs-01#section-4.1.2
latest_known_version_checked: '2026-12-09'
status_changed: '2026-12-05'
applicability:
  value: applicable
  reason_code: direct
  reason: This public-key algorithm is used to sign and verify messages.
aliases: []
dependencies:
  - target: standard/ecdsa
    constraint: as specified
    usage: runtime
    source: https://datatracker.ietf.org/doc/html/draft-ietf-sshm-composite-sigs-01#section-4.1.2
    relationship: component
    scope: Classical component of the hybrid construction.
  - target: standard/ml-dsa
    constraint: as specified
    usage: runtime
    source: https://datatracker.ietf.org/doc/html/draft-ietf-sshm-composite-sigs-01#section-4.1.2
---

Hybrid: post-quantum combined with a classical algorithm

The IETF document is a working-group Internet-Draft (revision 01).
