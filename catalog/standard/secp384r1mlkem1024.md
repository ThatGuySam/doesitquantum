---
schema_version: 3
id: secp384r1mlkem1024
name: SecP384r1MLKEM1024
kind: algorithm
ecosystem: standard
vendor: null
parent: null
uses_public_key_crypto: 'yes'
key_exchange:
  status: pq-default
  since_version: null
  algorithm: SecP384r1MLKEM1024
  note: The IETF published this TLS 1.3 group in standards-track RFC 10024 in August 2026.
  sources:
    - url: https://www.rfc-editor.org/rfc/rfc10024.html#section-7.3
      title: IETF RFC 10024, Section 7.3
      published: null
      accessed: '2026-12-05'
      quote: Combining secp384r1 ECDH with ML-KEM-1024
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ''
  sources: []
summary: 'Hybrid: post-quantum combined with a classical algorithm'
last_verified: '2026-12-09'
confidence: primary
description: A TLS 1.3 key agreement group combining secp384r1 ECDH with ML-KEM-1024.
description_source: https://www.rfc-editor.org/rfc/rfc10024.html#section-7.3
latest_known_version: null
latest_known_version_source: https://www.rfc-editor.org/rfc/rfc10024.html#section-7.3
latest_known_version_checked: '2026-12-09'
status_changed: '2026-12-05'
applicability:
  value: applicable
  reason_code: direct
  reason: This public-key algorithm is used to establish shared secrets.
aliases: []
dependencies:
  - target: standard/ecdh
    constraint: as specified
    usage: runtime
    source: https://www.rfc-editor.org/rfc/rfc10024.html#section-7.3
    relationship: component
    scope: Classical component of the hybrid construction.
  - target: standard/ml-kem
    constraint: as specified
    usage: runtime
    source: https://www.rfc-editor.org/rfc/rfc10024.html#section-7.3
---

Hybrid: post-quantum combined with a classical algorithm

The IETF published this TLS 1.3 group in standards-track RFC 10024 in August 2026.
