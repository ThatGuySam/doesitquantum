---
schema_version: 3
description: The comprehensive WSGI web application library.
description_source: https://pypi.org/pypi/werkzeug/json
latest_known_version: 3.1.9
latest_known_version_source: https://pypi.org/pypi/werkzeug/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The development server listens for HTTP requests and supports HTTPS with self-signed certificates.
aliases: []
registry: pypi/werkzeug
id: werkzeug
name: werkzeug
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: yes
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
summary: The development server listens for HTTP requests and supports HTTPS with self-signed certificates.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/pallets/werkzeug/
dependencies:
  - target: pypi/markupsafe
    constraint: ">=2.1.1"
    usage: runtime
    source: https://pypi.org/pypi/werkzeug/3.1.9/json
    basis: declared
  - target: pypi/watchdog
    constraint: '>=2.3; extra == "watchdog"'
    usage: possible
    source: https://pypi.org/pypi/werkzeug/3.1.9/json
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/pallets/werkzeug/3.1.9/src/werkzeug/serving.py
    title: Werkzeug HTTPS development listener
    published: null
    accessed: 2026-12-10
    quote: ssl_context.wrap_socket(self.socket, server_side=True)
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: The development server listens for HTTP requests and supports HTTPS with self-signed certificates.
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
    label: Werkzeug HTTPS development listener
    operation: tls
    plane: data
    applies_when: The Werkzeug development HTTP server explicitly started with a TLS context.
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
        target: runtime/python
        version_constraint: CPython ssl.SSLContext
        applies_when: The Werkzeug development HTTP server explicitly started with a TLS context.
        feature: Werkzeug HTTPS development listener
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
        target: runtime/python
        version_constraint: CPython ssl.SSLContext
        applies_when: The Werkzeug development HTTP server explicitly started with a TLS context.
        feature: Werkzeug HTTPS development listener
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

The development server listens for HTTP requests and supports HTTPS with self-signed certificates.
