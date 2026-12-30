---
schema_version: 3
description: pytest xdist plugin for distributed testing, most importantly across multiple CPUs.
description_source: https://pypi.org/pypi/pytest-xdist/json
latest_known_version: 3.9.0
latest_known_version_source: https://pypi.org/pypi/pytest-xdist/json
latest_known_version_checked: 2026-12-13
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
    source: https://pypi.org/pypi/pytest-xdist/3.9.0/json
    basis: declared
  - target: pypi/filelock
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/pytest-xdist/3.9.0/json
    basis: declared
    phase: build
  - target: pypi/pluggy
    constraint: ">=1.2"
    usage: runtime
    source: https://pypi.org/pypi/pytest-xdist/3.9.0/json
    basis: declared
  - target: pypi/psutil
    constraint: '>=3.0; extra == "psutil"'
    usage: possible
    source: https://pypi.org/pypi/pytest-xdist/3.9.0/json
    basis: declared
  - target: pypi/pytest
    constraint: ">=7.0.0"
    usage: runtime
    source: https://pypi.org/pypi/pytest-xdist/3.9.0/json
    basis: declared
  - target: pypi/setproctitle
    constraint: ; extra == "setproctitle"
    usage: possible
    source: https://pypi.org/pypi/pytest-xdist/3.9.0/json
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://pytest-xdist.readthedocs.io/en/latest/remote.html
    title: Pytest remote worker SSH
    published: null
    accessed: 2026-12-10
    quote: SSH and socket server are not planned for removal
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: ssh
    plane: data
    applies_when: Distributes tests through execnet, which supports ssh and socket remote gateways in addition to local subprocesses.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        source_refs: []
      - role: client
        capability: signatures
        status: unknown
        source_refs: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: Pytest remote worker SSH
    operation: ssh
    plane: data
    applies_when: Test workers reached by an execnet SSH gateway.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: pypi/execnet
        version_constraint: Installed execnet and the selected SSH client
        applies_when: Test workers reached by an execnet SSH gateway.
        feature: Pytest remote worker SSH
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: pypi/execnet
        version_constraint: Installed execnet and the selected SSH client
        applies_when: Test workers reached by an execnet SSH gateway.
        feature: Pytest remote worker SSH
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

Distributes tests through execnet, which supports ssh and socket remote gateways in addition to local subprocesses.
