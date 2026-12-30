---
schema_version: 3
description: High-level concurrency and networking framework on top of asyncio or Trio.
description_source: https://pypi.org/pypi/anyio/json
latest_known_version: 4.17.0
latest_known_version_source: https://pypi.org/pypi/anyio/json
latest_known_version_checked: 2026-12-30
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: pypi/anyio
dependencies:
  - target: pypi/exceptiongroup
    constraint: '>=1.0.2; python_version < "3.11"'
    usage: possible
    source: https://pypi.org/pypi/anyio/4.16.0/json
    basis: declared
  - target: pypi/idna
    constraint: ">=2.8"
    usage: runtime
    source: https://pypi.org/pypi/anyio/4.16.0/json
    basis: declared
  - target: pypi/trio
    constraint: '>=0.32.0; extra == "trio"'
    usage: possible
    source: https://pypi.org/pypi/anyio/4.16.0/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: '>=4.16.0; python_version < "3.15"'
    usage: possible
    source: https://pypi.org/pypi/anyio/4.16.0/json
    basis: declared
id: "anyio"
name: "anyio"
kind: "package"
ecosystem: "pypi"
vendor: "agronholm"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/anyio/json"
      title: "PyPI publisher metadata for anyio"
      published: null
      accessed: "2026-12-03"
      quote: "High-level concurrency and networking framework on top of asyncio or Trio"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/anyio/json"
      title: "PyPI publisher metadata for anyio"
      published: null
      accessed: "2026-12-03"
      quote: "High-level concurrency and networking framework on top of asyncio or Trio"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-13"
confidence: "primary"
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/agronholm/anyio/4.16.0/src/anyio/streams/tls.py
    title: AnyIO TLS stream
    published: null
    accessed: 2026-12-10
    quote: ssl_context.wrap_bio
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: No public-key cryptography in the package’s documented role.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: AnyIO TLS stream
    operation: tls
    plane: data
    applies_when: TLSStream wrapping a connection using the Python SSL context.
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
        version_constraint: CPython ssl with the linked OpenSSL
        applies_when: TLSStream wrapping a connection using the Python SSL context.
        feature: AnyIO TLS stream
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
        version_constraint: CPython ssl with the linked OpenSSL
        applies_when: TLSStream wrapping a connection using the Python SSL context.
        feature: AnyIO TLS stream
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

No public-key cryptography in the package’s documented role.
