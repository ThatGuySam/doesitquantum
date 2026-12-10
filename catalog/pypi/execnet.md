---
schema_version: 3
description: "execnet: rapid multi-Python deployment."
description_source: https://pypi.org/pypi/execnet/json
latest_known_version: 2.1.2
latest_known_version_source: https://pypi.org/pypi/execnet/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: Creates gateways to remote Python interpreters over sockets and ssh (via the external ssh binary).
aliases: []
registry: pypi/execnet
id: execnet
name: execnet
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
summary: Creates gateways to remote Python interpreters over sockets and ssh (via the external ssh binary).
last_verified: 2026-12-09
confidence: unverified
dependencies:
  - target: pypi/hatch
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/execnet/2.1.2/json
    basis: declared
  - target: pypi/pre-commit
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/execnet/2.1.2/json
    basis: declared
  - target: pypi/pytest
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/execnet/2.1.2/json
    basis: declared
  - target: pypi/tox
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/execnet/2.1.2/json
    basis: declared
---

Creates gateways to remote Python interpreters over sockets and ssh (via the external ssh binary).
