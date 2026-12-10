---
schema_version: 3
id: sntrup761
name: sntrup761
kind: algorithm
ecosystem: standard
vendor: null
parent: null
uses_public_key_crypto: 'yes'
key_exchange:
  status: pq-default
  since_version: null
  algorithm: sntrup761
  note: RFC 9941 specifies an SSH hybrid that uses sntrup761. The RFC is Informational.
  sources:
    - url: https://www.rfc-editor.org/rfc/rfc9941.html#section-1
      title: IETF RFC 9941, Section 1
      published: null
      accessed: '2026-12-05'
      quote: post-quantum small lattice-based key-encapsulation mechanisms
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ''
  sources: []
summary: Post-quantum algorithm
last_verified: '2026-12-09'
confidence: primary
description: A lattice-based key-encapsulation mechanism in the Streamlined NTRU Prime family.
description_source: https://www.rfc-editor.org/rfc/rfc9941.html#section-1
latest_known_version: null
latest_known_version_source: https://www.rfc-editor.org/rfc/rfc9941.html#section-1
latest_known_version_checked: '2026-12-09'
status_changed: '2026-12-05'
applicability:
  value: applicable
  reason_code: direct
  reason: This public-key algorithm is used to establish shared secrets.
aliases: []
---

Post-quantum algorithm

RFC 9941 specifies an SSH hybrid that uses sntrup761. The RFC is Informational.
