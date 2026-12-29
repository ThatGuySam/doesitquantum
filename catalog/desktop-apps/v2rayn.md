---
schema_version: 3
description: null
description_source: null
latest_known_version: 2026.1110.50.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9N0866FS04W8%2C9PFGJ25JL6X3%2C9NR5B8GVVM13%2C9PGJGD53TN86%2C9PD0CD1VSZNG%2C9PMXK8CZC7KR%2C9N84P5R9V32W%2C9PD9N7GXC2B7%2C9PG6VWGV9454%2C9NZJNDTLVKR1&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9PG6VWGV9454
distributions:
  - platform: windows
    store: microsoft-store
    id: 9PG6VWGV9454
    url: https://apps.microsoft.com/detail/9PG6VWGV9454?hl=en-US&gl=US
id: v2rayn
name: v2rayN
kind: app
ecosystem: desktop-apps
vendor: Bit inc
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
summary: The v2rayN HTTP helper uses .NET HttpClient for requests including downloads. Its TLS key exchange remains unverified.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://apps.microsoft.com/detail/9PG6VWGV9454?hl=en-US&gl=US
priority: high
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/2dust/v2rayN/master/v2rayN/ServiceLib/Helper/HttpClientHelper.cs
    title: v2rayN .NET HTTP client
    published: null
    accessed: 2026-12-10
    quote: new HttpClient(handler)
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: The v2rayN desktop client makes outbound HTTPS requests.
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
    label: v2rayN .NET HTTP client
    operation: tls
    plane: data
    applies_when: HTTPS requests made by the v2rayN .NET HTTP helper, including the paths that use it for downloads.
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
        target: runtime/dotnet
        version_constraint: Running .NET platform TLS provider for HTTPS
        applies_when: HTTPS requests made by the v2rayN .NET HTTP helper, including the paths that use it for downloads.
        feature: v2rayN .NET HTTP client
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
        target: runtime/dotnet
        version_constraint: Running .NET platform TLS provider for HTTPS
        applies_when: HTTPS requests made by the v2rayN .NET HTTP helper, including the paths that use it for downloads.
        feature: v2rayN .NET HTTP client
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

The v2rayN HTTP helper uses .NET HttpClient for requests including downloads. Its TLS key exchange remains unverified.
