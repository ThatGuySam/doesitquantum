---
schema_version: 3
description: "ruamel.yaml reads and writes YAML while preserving comments and key order."
description_source: https://pypi.org/pypi/ruamel-yaml/json
latest_known_version: 0.19.1
latest_known_version_source: https://pypi.org/pypi/ruamel-yaml/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented scope is local or type-only and supplies no indication of network requests.
aliases: []
registry: pypi/ruamel-yaml
id: ruamel-yaml
name: ruamel-yaml
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The documented scope is local or type-only and supplies no indication of network requests.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://sourceforge.net/p/ruamel-yaml/code/ci/default/tree/
dependencies:
  - target: pypi/mercurial
    constraint: '>5.7; extra == "docs"'
    usage: possible
    source: https://pypi.org/pypi/ruamel-yaml/0.19.1/json
    basis: declared
    phase: build
  - target: pypi/ruamel-yaml-clib
    constraint: ; platform_python_implementation == "CPython" and extra == "oldlibyaml"
    usage: possible
    source: https://pypi.org/pypi/ruamel-yaml/0.19.1/json
    basis: declared
  - target: pypi/ruamel-yaml-clibz
    constraint: '>=0.3.7; platform_python_implementation == "CPython" and extra == "libyaml"'
    usage: possible
    source: https://pypi.org/pypi/ruamel-yaml/0.19.1/json
    basis: declared
  - target: pypi/ruamel-yaml-jinja2
    constraint: '>=0.2; extra == "jinja2"'
    usage: possible
    source: https://pypi.org/pypi/ruamel-yaml/0.19.1/json
    basis: declared
  - target: pypi/ryd
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/ruamel-yaml/0.19.1/json
    basis: declared
    phase: build
---

The documented scope is local or type-only and supplies no indication of network requests.
