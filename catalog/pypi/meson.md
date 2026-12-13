---
schema_version: 3
description: Meson can fetch source archives over HTTPS through Python during build configuration.
description_source: https://mesonbuild.com/Wrap-dependency-system-manual.html
latest_known_version: 1.12.1
latest_known_version_source: https://pypi.org/pypi/meson/1.12.1/json
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: Meson can fetch source archives over HTTPS through Python during build configuration.
  phase: build
aliases: []
registry: pypi/meson
id: meson
name: meson
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The selected build download transport and peer determine negotiation.
  sources:
    - url: https://raw.githubusercontent.com/mesonbuild/meson/1.12.1/mesonbuild/wrap/wrap.py
      title: Meson 1.12.1 wrap download implementation
      published: null
      accessed: 2026-12-10
      quote: urllib.request.urlopen(req, timeout=REQ_TIMEOUT, context=ssl_truststore())
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The selected build download transport and peer determine negotiation.
  sources:
    - url: https://raw.githubusercontent.com/mesonbuild/meson/1.12.1/mesonbuild/wrap/wrap.py
      title: Meson 1.12.1 wrap download implementation
      published: null
      accessed: 2026-12-10
      quote: urllib.request.urlopen(req, timeout=REQ_TIMEOUT, context=ssl_truststore())
summary: Meson can fetch source archives over HTTPS through Python during build configuration.
last_verified: 2026-12-11
confidence: primary
upstream_url: https://mesonbuild.com/Wrap-dependency-system-manual.html
dependencies:
  - target: pypi/mypy
    constraint: ; extra == "typing"
    usage: possible
    source: https://pypi.org/pypi/meson/1.12.1/json
    basis: declared
  - target: pypi/ninja
    constraint: '>=1.8.2; extra == "ninja"'
    usage: possible
    source: https://pypi.org/pypi/meson/1.12.1/json
    basis: declared
  - target: pypi/tqdm
    constraint: ; extra == "progress"
    usage: possible
    source: https://pypi.org/pypi/meson/1.12.1/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: ; python_version < "3.8" and extra == "typing"
    usage: possible
    source: https://pypi.org/pypi/meson/1.12.1/json
    basis: declared
  - target: runtime/python
    constraint: HTTPS wrap downloads using urllib with CPython TLS
    usage: possible
    phase: runtime
    source: https://raw.githubusercontent.com/mesonbuild/meson/1.12.1/mesonbuild/wrap/wrap.py
    basis: inferred
---

Meson can fetch source archives over HTTPS through Python during build configuration.
