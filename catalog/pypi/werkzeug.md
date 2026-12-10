---
schema_version: 3
description: The comprehensive WSGI web application library.
description_source: https://pypi.org/pypi/werkzeug/json
latest_known_version: 3.1.9
latest_known_version_source: https://pypi.org/pypi/werkzeug/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The development server listens for HTTP requests and supports HTTPS with self-signed certificates.
aliases: []
registry: pypi/werkzeug
id: werkzeug
name: werkzeug
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: yes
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
summary: The development server listens for HTTP requests and supports HTTPS with self-signed certificates.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/pallets/werkzeug/
dependencies:
  - target: pypi/markupsafe
    constraint: ">=2.1.1"
    usage: runtime
    source: https://pypi.org/pypi/werkzeug/3.1.9/json
    basis: declared
  - target: pypi/watchdog
    constraint: '>=2.3; extra == "watchdog"'
    usage: possible
    source: https://pypi.org/pypi/werkzeug/3.1.9/json
    basis: declared
---

The development server listens for HTTP requests and supports HTTPS with self-signed certificates.
