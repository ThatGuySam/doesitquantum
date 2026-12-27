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
  reason: Deliverability checks ask the configured dnspython resolver for MX records.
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
  note: "The deliverability check uses the supplied resolver or the dnspython default resolver."
  sources:
    - url: https://raw.githubusercontent.com/JoshData/python-email-validator/v2.4.0/email_validator/deliverability.py
      title: email-validator 2.4.0 deliverability checks
      published: null
      accessed: 2026-12-27
      quote: "response = dns_resolver.resolve(domain, \"MX\")"
    - url: https://raw.githubusercontent.com/JoshData/python-email-validator/v2.4.0/email_validator/deliverability.py
      title: email-validator 2.4.0 default resolver
      published: null
      accessed: 2026-12-27
      quote: "dns_resolver = dns.resolver.get_default_resolver()"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Deliverability checks ask the configured dnspython resolver for MX records.
last_verified: 2026-12-27
confidence: primary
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

Deliverability checks ask the configured dnspython resolver for MX records.
