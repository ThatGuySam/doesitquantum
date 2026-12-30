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
last_verified: 2026-12-26
confidence: unverified
dependencies:
  - target: pypi/hatch
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/execnet/2.1.2/json
    basis: declared
    phase: build
  - target: pypi/pre-commit
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/execnet/2.1.2/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/execnet/2.1.2/json
    basis: declared
    phase: build
  - target: pypi/tox
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/execnet/2.1.2/json
    basis: declared
    phase: build
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/pytest-dev/execnet/v2.1.2/src/execnet/multi.py
    title: execnet external SSH transport
    published: null
    accessed: 2026-12-26
    quote: "Valid types: ``popen``, ``ssh=hostname``, ``socket=host:port``."
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: ssh
    plane: data
    applies_when: Creates gateways to remote Python interpreters over sockets and ssh (via the external ssh binary).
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
    label: execnet external SSH transport
    operation: ssh
    plane: data
    applies_when: An execnet SSH gateway where the external ssh executable resolves to OpenSSH.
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
        target: tool/openssh-client
        version_constraint: Version and settings of the installed OpenSSH client
        applies_when: An execnet SSH gateway where the external ssh executable resolves to OpenSSH.
        feature: execnet external SSH transport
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
        target: tool/openssh-client
        version_constraint: Version and settings of the installed OpenSSH client
        applies_when: An execnet SSH gateway where the external ssh executable resolves to OpenSSH.
        feature: execnet external SSH transport
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

Creates gateways to remote Python interpreters over sockets and ssh (via the external ssh binary).
