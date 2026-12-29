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
    - url: https://raw.githubusercontent.com/mesonbuild/meson-python/0.22.1/mesonpy/__init__.py
      title: meson-python 0.22.1 build configuration
      published: null
      accessed: 2026-12-27
      quote: "self._run(self._meson + ['setup', *setup_args])"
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
last_verified: 2026-12-27
confidence: primary
upstream_url: https://mesonbuild.com/meson-python/
dependencies:
  - target: pypi/meson
    constraint: '>=0.64.0; python_version < "3.12"'
    usage: possible
    source: https://pypi.org/pypi/meson-python/0.22.1/json
    basis: declared
  - target: pypi/meson
    constraint: '>=1.2.3; python_version >= "3.12"'
    usage: possible
    source: https://pypi.org/pypi/meson-python/0.22.1/json
    basis: declared
  - target: pypi/packaging
    constraint: '>=23.2; sys_platform != "ios"'
    usage: possible
    source: https://pypi.org/pypi/meson-python/0.22.1/json
    basis: declared
  - target: pypi/packaging
    constraint: '>=24.2; sys_platform == "ios"'
    usage: possible
    source: https://pypi.org/pypi/meson-python/0.22.1/json
    basis: declared
  - target: pypi/pyproject-metadata
    constraint: ">=0.9.0"
    usage: runtime
    source: https://pypi.org/pypi/meson-python/0.22.1/json
    basis: declared
  - target: pypi/tomli
    constraint: '>=1.0.0; python_version < "3.11"'
    usage: possible
    source: https://pypi.org/pypi/meson-python/0.22.1/json
    basis: declared
---

The meson-python build backend invokes Meson to configure Python package builds.
