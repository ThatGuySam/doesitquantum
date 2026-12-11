---
schema_version: 3
id: mlkem1024nistp384-sha384
name: mlkem1024nistp384-sha384
kind: algorithm
ecosystem: standard
vendor: null
parent: null
uses_public_key_crypto: 'yes'
key_exchange:
  status: pq-default
  since_version: null
  algorithm: mlkem1024nistp384-sha384
  note: The IETF published this SSH key exchange in Informational RFC 10042 in August 2026.
  sources:
    - url: https://www.rfc-editor.org/rfc/rfc10042.html#section-2.3.2
      title: IETF RFC 10042, Section 2.3.2
      published: null
      accessed: '2026-12-05'
      quote: represent ML-KEM-1024 public key and ciphertext
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ''
  sources: []
summary: 'Hybrid: post-quantum combined with a classical algorithm'
last_verified: '2026-12-09'
confidence: primary
description: An SSH key exchange combining P-384 ECDH with ML-KEM-1024.
description_source: https://www.rfc-editor.org/rfc/rfc10042.html#section-2.3.2
latest_known_version: null
latest_known_version_source: https://www.rfc-editor.org/rfc/rfc10042.html#section-2.3.2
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
    source: https://www.rfc-editor.org/rfc/rfc10042.html#section-2.3.2
    relationship: component
    scope: Classical component of the hybrid construction.
  - target: standard/ml-kem
    constraint: as specified
    usage: runtime
    source: https://www.rfc-editor.org/rfc/rfc10042.html#section-2.3.2
---

Hybrid: post-quantum combined with a classical algorithm

The IETF published this SSH key exchange in Informational RFC 10042 in August 2026.
