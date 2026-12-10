---
schema_version: 3
description: Consume Server-Sent Event (SSE) messages with HTTPX.
description_source: https://pypi.org/pypi/httpx-sse/json
latest_known_version: 0.4.3
latest_known_version_source: https://pypi.org/pypi/httpx-sse/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: Consumes Server-Sent Events over HTTP using the caller's HTTPX client, which handles connections and TLS.
aliases: []
registry: pypi/httpx-sse
id: httpx-sse
name: httpx-sse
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
summary: Consumes Server-Sent Events over HTTP using the caller's HTTPX client, which handles connections and TLS.
last_verified: 2026-12-09
confidence: unverified
dependencies: []
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/florimondmanca/httpx-sse/0.4.3/src/httpx_sse/_api.py
    title: Python HTTPX Server-Sent Events client
    published: null
    accessed: 2026-12-10
    quote: "with client.stream(method, url, headers=headers, **kwargs) as response:"
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: Consumes Server-Sent Events over HTTP using the caller's HTTPX client, which handles connections and TLS.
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
    label: Python HTTPX Server-Sent Events client
    operation: tls
    plane: data
    applies_when: SSE over HTTPS with a supplied HTTPX client using its default transport.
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
        target: pypi/httpx
        version_constraint: Installed HTTPX transport
        applies_when: SSE over HTTPS with a supplied HTTPX client using its default transport.
        feature: Python HTTPX Server-Sent Events client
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
        target: pypi/httpx
        version_constraint: Installed HTTPX transport
        applies_when: SSE over HTTPS with a supplied HTTPX client using its default transport.
        feature: Python HTTPX Server-Sent Events client
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

Consumes Server-Sent Events over HTTP using the caller's HTTPX client, which handles connections and TLS.
