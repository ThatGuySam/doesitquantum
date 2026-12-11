---
schema_version: 3
description: Pooch retrieves data files using Requests for HTTP and HTTPS downloads.
description_source: https://raw.githubusercontent.com/fatiando/pooch/v1.9.0/pooch/downloaders.py
latest_known_version: 1.9.0
latest_known_version_source: https://pypi.org/pypi/pooch/1.9.0/json
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: Pooch retrieves data files using Requests for HTTP and HTTPS downloads.
aliases: []
registry: pypi/pooch
id: pooch
name: Pooch
kind: package
ecosystem: pypi
vendor: Fatiando a Terra
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  algorithm: null
  note: HTTPS uses the installed Requests transport and Python TLS configuration.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/fatiando/pooch/v1.9.0/pooch/downloaders.py
      title: Pooch 1.9.0 downloader
      published: null
      accessed: 2026-12-10
      quote: response = requests.get(url, timeout=timeout, **kwargs)
signatures:
  status: unknown
  algorithm: null
  note: HTTPS uses the installed Requests transport and Python TLS configuration.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/fatiando/pooch/v1.9.0/pooch/downloaders.py
      title: Pooch 1.9.0 downloader
      published: null
      accessed: 2026-12-10
      quote: response = requests.get(url, timeout=timeout, **kwargs)
summary: Pooch retrieves data files using Requests for HTTP and HTTPS downloads.
last_verified: 2026-12-11
confidence: primary
dependencies:
  - target: pypi/requests
    basis: declared
    phase: runtime
    usage: runtime
    constraint: ">=2.19.0"
    source: https://pypi.org/pypi/pooch/1.9.0/json
---

Pooch retrieves data files using Requests for HTTP and HTTPS downloads.

[HTTP downloader implementation](https://raw.githubusercontent.com/fatiando/pooch/v1.9.0/pooch/downloaders.py)
