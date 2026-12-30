---
schema_version: 3
description: Fast implementation of asyncio event loop on top of libuv.
description_source: https://pypi.org/pypi/uvloop/json
latest_known_version: 0.24.0
latest_known_version_source: https://pypi.org/pypi/uvloop/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The event loop implements TCP and UDP transports using libuv.
aliases: []
registry: pypi/uvloop
id: uvloop
name: uvloop
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: "The TLS transport calls wrap_bio on its Python SSL context."
  sources:
    - url: https://raw.githubusercontent.com/MagicStack/uvloop/v0.24.0/uvloop/sslproto.pyx
      title: "uvloop 0.24.0 TLS protocol"
      published: null
      accessed: 2026-12-28
      quote: "self._sslobj = self._sslcontext.wrap_bio("
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The event loop implements TCP and UDP transports using libuv.
last_verified: 2026-12-28
confidence: primary
upstream_url: https://github.com/MagicStack/uvloop
dependencies:
  - target: pypi/aiohttp
    constraint: '>=3.10.5; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/uvloop/0.24.0/json
    basis: declared
    phase: build
  - target: pypi/cython
    constraint: ~=3.1; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/uvloop/0.24.0/json
    basis: declared
    phase: build
  - target: pypi/flake8
    constraint: ~=6.1; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/uvloop/0.24.0/json
    basis: declared
    phase: build
  - target: pypi/mypy
    constraint: '>=0.800; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/uvloop/0.24.0/json
    basis: declared
    phase: build
  - target: pypi/packaging
    constraint: '>=20; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/uvloop/0.24.0/json
    basis: declared
    phase: build
  - target: pypi/psutil
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/uvloop/0.24.0/json
    basis: declared
    phase: build
  - target: pypi/pycodestyle
    constraint: ~=2.11.0; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/uvloop/0.24.0/json
    basis: declared
    phase: build
  - target: pypi/pyopenssl
    constraint: ~=26.4.0; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/uvloop/0.24.0/json
    basis: declared
    phase: build
  - target: pypi/setuptools
    constraint: '>=60; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/uvloop/0.24.0/json
    basis: declared
    phase: build
  - target: pypi/sphinx
    constraint: ~=4.1.2; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/uvloop/0.24.0/json
    basis: declared
    phase: build
  - target: pypi/sphinx-rtd-theme
    constraint: ~=0.5.2; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/uvloop/0.24.0/json
    basis: declared
    phase: build
  - target: pypi/sphinxcontrib-asyncio
    constraint: ~=0.3.0; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/uvloop/0.24.0/json
    basis: declared
    phase: build
  - target: runtime/python
    constraint: uvloop 0.24.0 with a CPython ssl.SSLContext
    basis: inferred
    phase: runtime
    usage: possible
    source: https://raw.githubusercontent.com/MagicStack/uvloop/v0.24.0/uvloop/sslproto.pyx
---

The event loop implements TCP and UDP transports using libuv.
