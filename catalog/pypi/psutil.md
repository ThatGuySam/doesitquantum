---
schema_version: 3
description: Cross-platform lib for process and system monitoring.
description_source: https://pypi.org/pypi/psutil/json
latest_known_version: 7.2.2
latest_known_version_source: https://pypi.org/pypi/psutil/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented operation does not open network connections or use public keys.
aliases: []
registry: pypi/psutil
dependencies:
  - target: pypi/abi3audit
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/black
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/check-manifest
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/colorama
    constraint: ; os_name == "nt" and extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/coverage
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/packaging
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/psleak
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/psleak
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/pylint
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/pyperf
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/pypinfo
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/pyreadline3
    constraint: ; os_name == "nt" and extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/pytest-cov
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/pytest-instafail
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/pytest-instafail
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/pytest-xdist
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/pytest-xdist
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/pywin32
    constraint: ; (os_name == "nt" and implementation_name != "pypy") and extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/pywin32
    constraint: ; (os_name == "nt" and implementation_name != "pypy") and extra == "test"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/requests
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/rstcheck
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/ruff
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/setuptools
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/setuptools
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/sphinx
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/sphinx-rtd-theme
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/toml-sort
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/twine
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/validate-pyproject
    constraint: '[all]; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/virtualenv
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/vulture
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/wheel
    constraint: ; (os_name == "nt" and implementation_name != "pypy") and extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/wheel
    constraint: ; (os_name == "nt" and implementation_name != "pypy") and extra == "test"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/wheel
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/wmi
    constraint: ; (os_name == "nt" and implementation_name != "pypy") and extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
  - target: pypi/wmi
    constraint: ; (os_name == "nt" and implementation_name != "pypy") and extra == "test"
    usage: possible
    source: https://pypi.org/pypi/psutil/7.2.2/json
    basis: declared
    phase: build
id: "psutil"
name: "psutil"
kind: "package"
ecosystem: "pypi"
vendor: "giampaolo"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/psutil/json"
      title: "PyPI publisher metadata for psutil"
      published: null
      accessed: "2026-12-03"
      quote: "Cross-platform lib for process and system monitoring."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/psutil/json"
      title: "PyPI publisher metadata for psutil"
      published: null
      accessed: "2026-12-03"
      quote: "Cross-platform lib for process and system monitoring."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
