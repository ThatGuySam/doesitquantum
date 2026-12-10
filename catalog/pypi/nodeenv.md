---
schema_version: 3
description: Node.js virtual environment builder.
description_source: https://pypi.org/pypi/nodeenv/json
latest_known_version: 1.12.0
latest_known_version_source: https://pypi.org/pypi/nodeenv/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: Downloads Node.js distributions from nodejs.org over HTTPS (urllib with certifi).
aliases: []
registry: pypi/nodeenv
id: nodeenv
name: nodeenv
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
summary: Downloads Node.js distributions from nodejs.org over HTTPS (urllib with certifi).
last_verified: 2026-12-09
confidence: unverified
dependencies:
  - target: pypi/certifi
    constraint: ; extra == "certifi"
    usage: possible
    source: https://pypi.org/pypi/nodeenv/1.12.0/json
    basis: declared
  - target: pypi/shtab
    constraint: '>=1.11; extra == "completion"'
    usage: possible
    source: https://pypi.org/pypi/nodeenv/1.12.0/json
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/ekalinin/nodeenv/1.12.0/nodeenv.py
    title: nodeenv archive downloads
    published: null
    accessed: 2026-12-10
    quote: context = ssl.SSLContext(ssl.PROTOCOL_TLS)
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: Downloads Node.js distributions from nodejs.org over HTTPS (urllib with certifi).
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
    label: nodeenv archive downloads
    operation: tls
    plane: data
    applies_when: HTTPS archive downloads via nodeenv’s Python URL opener.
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
        target: runtime/python
        version_constraint: CPython urllib and ssl
        applies_when: HTTPS archive downloads via nodeenv’s Python URL opener.
        feature: nodeenv archive downloads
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
        target: runtime/python
        version_constraint: CPython urllib and ssl
        applies_when: HTTPS archive downloads via nodeenv’s Python URL opener.
        feature: nodeenv archive downloads
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

Downloads Node.js distributions from nodejs.org over HTTPS (urllib with certifi).
