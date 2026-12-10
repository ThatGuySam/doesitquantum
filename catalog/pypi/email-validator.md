---
schema_version: 3
description: A robust email address syntax and deliverability validation library.
description_source: https://pypi.org/pypi/email-validator/json
latest_known_version: 2.4.0
latest_known_version_source: https://pypi.org/pypi/email-validator/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: Deliverability checks perform DNS MX lookups through dnspython (plain DNS, no DNSSEC/TLS used).
aliases: []
registry: pypi/email-validator
id: email-validator
name: email-validator
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Deliverability checks perform DNS MX lookups through dnspython (plain DNS, no DNSSEC/TLS used).
last_verified: 2026-12-09
confidence: unverified
dependencies:
  - target: pypi/dnspython
    constraint: ">=2.0.0"
    usage: runtime
    source: https://pypi.org/pypi/email-validator/2.4.0/json
    basis: declared
  - target: pypi/idna
    constraint: ">=2.0.0"
    usage: runtime
    source: https://pypi.org/pypi/email-validator/2.4.0/json
    basis: declared
---

Deliverability checks perform DNS MX lookups through dnspython (plain DNS, no DNSSEC/TLS used).
