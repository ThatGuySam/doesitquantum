---
schema_version: 3
description: pytest xdist plugin for distributed testing, most importantly across multiple CPUs.
description_source: https://pypi.org/pypi/pytest-xdist/json
latest_known_version: 3.8.0
latest_known_version_source: https://pypi.org/pypi/pytest-xdist/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: Distributes tests through execnet, which supports ssh and socket remote gateways in addition to local subprocesses.
aliases: []
registry: pypi/pytest-xdist
id: pytest-xdist
name: pytest-xdist
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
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
summary: Distributes tests through execnet, which supports ssh and socket remote gateways in addition to local subprocesses.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://github.com/pytest-dev/pytest-xdist
dependencies:
  - target: pypi/execnet
    constraint: ">=2.1"
    usage: runtime
    source: https://pypi.org/pypi/pytest-xdist/3.8.0/json
    basis: declared
  - target: pypi/filelock
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/pytest-xdist/3.8.0/json
    basis: declared
  - target: pypi/psutil
    constraint: '>=3.0; extra == "psutil"'
    usage: possible
    source: https://pypi.org/pypi/pytest-xdist/3.8.0/json
    basis: declared
  - target: pypi/pytest
    constraint: ">=7.0.0"
    usage: runtime
    source: https://pypi.org/pypi/pytest-xdist/3.8.0/json
    basis: declared
  - target: pypi/setproctitle
    constraint: ; extra == "setproctitle"
    usage: possible
    source: https://pypi.org/pypi/pytest-xdist/3.8.0/json
    basis: declared
---

Distributes tests through execnet, which supports ssh and socket remote gateways in addition to local subprocesses.
