---
schema_version: 3
description: uritemplate expands RFC 6570 URI templates using values supplied by Python code.
description_source: https://pypi.org/pypi/uritemplate/4.2.0/json
latest_known_version: 4.2.0
latest_known_version_source: https://pypi.org/pypi/uritemplate/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The template engine constructs a URI string from parameters.
aliases: []
registry: pypi/uritemplate
id: uritemplate
name: uritemplate
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Expanding a template does not open the resulting URI.
  sources:
    - url: https://pypi.org/pypi/uritemplate/4.2.0/json
      title: uritemplate 4.2.0 release description
      published: 2025-06-02
      accessed: 2026-12-28
      quote: Implementation of RFC 6570 URI Templates
    - url: https://raw.githubusercontent.com/python-hyper/uritemplate/4.2.0/uritemplate/template.py
      title: uritemplate 4.2.0 uritemplate/template.py
      published: null
      accessed: 2026-12-29
      quote: Expand the template with the given parameters.
    - url: https://raw.githubusercontent.com/python-hyper/uritemplate/4.2.0/uritemplate/template.py
      title: uritemplate 4.2.0 uritemplate/template.py
      published: null
      accessed: 2026-12-29
      quote: |-
        uri = t.expand(gist_id=123456)
                resp = requests.get(uri)
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The expansion routine does not sign the resulting URI.
  sources:
    - url: https://pypi.org/pypi/uritemplate/4.2.0/json
      title: uritemplate 4.2.0 release description
      published: 2025-06-02
      accessed: 2026-12-28
      quote: Implementation of RFC 6570 URI Templates
    - url: https://raw.githubusercontent.com/python-hyper/uritemplate/4.2.0/uritemplate/template.py
      title: uritemplate 4.2.0 uritemplate/template.py
      published: null
      accessed: 2026-12-29
      quote: Expand the template with the given parameters.
    - url: https://raw.githubusercontent.com/python-hyper/uritemplate/4.2.0/uritemplate/template.py
      title: uritemplate 4.2.0 uritemplate/template.py
      published: null
      accessed: 2026-12-29
      quote: |-
        uri = t.expand(gist_id=123456)
                resp = requests.get(uri)
summary: uritemplate builds URI strings. In the example a separate HTTP client sends the request.
last_verified: 2026-12-29
confidence: primary
dependencies: []
upstream_url: https://github.com/python-hyper/uritemplate
---

uritemplate builds URI strings. In the example a separate HTTP client sends the request.
