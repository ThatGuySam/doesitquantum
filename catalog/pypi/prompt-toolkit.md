---
schema_version: 3
description: Library for building powerful interactive command lines in Python.
description_source: https://pypi.org/pypi/prompt-toolkit/json
latest_known_version: 3.0.53
latest_known_version_source: https://pypi.org/pypi/prompt-toolkit/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The package can serve terminal applications over Telnet or SSH.
aliases: []
registry: pypi/prompt-toolkit
id: prompt-toolkit
name: prompt-toolkit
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
summary: The package can serve terminal applications over Telnet or SSH.
last_verified: 2026-12-09
confidence: unverified
dependencies:
  - target: pypi/wcwidth
    constraint: ">=0.1.4"
    usage: runtime
    source: https://pypi.org/pypi/prompt-toolkit/3.0.53/json
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/prompt-toolkit/python-prompt-toolkit/3.0.53/src/prompt_toolkit/contrib/ssh/server.py
    title: prompt_toolkit 3.0.53 SSH server
    published: null
    accessed: 2026-12-10
    quote: asyncssh.create_server(
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: ssh
    plane: data
    applies_when: The package can serve terminal applications over Telnet or SSH.
    roles:
      - server
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: server
        capability: key_exchange
        status: unknown
        source_refs: []
      - role: server
        capability: signatures
        status: unknown
        source_refs: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: Optional SSH server
    operation: ssh
    plane: data
    applies_when: The application explicitly runs the bundled SSH server helper with AsyncSSH installed.
    roles:
      - server
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: server
        capability: key_exchange
        group: transport
        target: pypi/asyncssh
        version_constraint: prompt_toolkit 3.0.53 with caller-installed AsyncSSH
        applies_when: The application explicitly runs the bundled SSH server helper with AsyncSSH installed.
        feature: Optional SSH server
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: server
        capability: signatures
        group: transport
        target: pypi/asyncssh
        version_constraint: prompt_toolkit 3.0.53 with caller-installed AsyncSSH
        applies_when: The application explicitly runs the bundled SSH server helper with AsyncSSH installed.
        feature: Optional SSH server
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

The package can serve terminal applications over Telnet or SSH.
