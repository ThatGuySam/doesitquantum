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
  - target: pypi/packaging
    constraint: ">=20.0"
    usage: runtime
    source: https://pypi.org/pypi/pooch/1.9.0/json
    basis: declared
  - target: pypi/paramiko
    constraint: '>=2.7.0; extra == "sftp"'
    usage: possible
    source: https://pypi.org/pypi/pooch/1.9.0/json
    basis: declared
  - target: pypi/platformdirs
    constraint: ">=2.5.0"
    usage: runtime
    source: https://pypi.org/pypi/pooch/1.9.0/json
    basis: declared
  - target: pypi/pytest-httpserver
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/pooch/1.9.0/json
    basis: declared
  - target: pypi/pytest-localftpserver
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/pooch/1.9.0/json
    basis: declared
  - target: pypi/requests
    constraint: ">=2.19.0"
    usage: runtime
    source: https://pypi.org/pypi/pooch/1.9.0/json
    basis: declared
  - target: pypi/tqdm
    constraint: <5.0.0,>=4.41.0; extra == "progress"
    usage: possible
    source: https://pypi.org/pypi/pooch/1.9.0/json
    basis: declared
  - target: pypi/xxhash
    constraint: '>=1.4.3; extra == "xxhash"'
    usage: possible
    source: https://pypi.org/pypi/pooch/1.9.0/json
    basis: declared
---

Pooch retrieves data files using Requests for HTTP and HTTPS downloads.

[HTTP downloader implementation](https://raw.githubusercontent.com/fatiando/pooch/v1.9.0/pooch/downloaders.py)
