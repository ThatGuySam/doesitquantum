---
schema_version: 3
description: The meson-python build backend invokes Meson to configure Python package builds.
description_source: https://mesonbuild.com/meson-python/
latest_known_version: 0.22.1
latest_known_version_source: https://pypi.org/pypi/meson-python/0.22.1/json
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: The meson-python build backend invokes Meson to configure Python package builds.
  phase: build
aliases: []
registry: pypi/meson-python
id: meson-python
name: meson-python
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
    - url: https://pypi.org/pypi/meson-python/0.22.1/json
      title: meson-python 0.22.1 PyPI runtime dependencies
      published: null
      accessed: 2026-12-10
      quote: meson>=1.2.3
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The selected build download transport and peer determine negotiation.
  sources:
    - url: https://pypi.org/pypi/meson-python/0.22.1/json
      title: meson-python 0.22.1 PyPI runtime dependencies
      published: null
      accessed: 2026-12-10
      quote: meson>=1.2.3
summary: The meson-python build backend invokes Meson to configure Python package builds.
last_verified: 2026-12-11
confidence: primary
upstream_url: https://mesonbuild.com/meson-python/
dependencies:
  - target: pypi/meson
    constraint: Meson >=0.64.0 or >=1.2.3 depending on the Python version
    usage: possible
    phase: runtime
    source: https://pypi.org/pypi/meson-python/0.22.1/json
    basis: declared
---

The meson-python build backend invokes Meson to configure Python package builds.
