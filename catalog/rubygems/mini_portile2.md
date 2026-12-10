---
schema_version: 3
description: Simple autoconf and cmake builder for developers.
description_source: https://rubygems.org/api/v1/gems/mini_portile2.json
latest_known_version: 2.8.9
latest_known_version_source: https://rubygems.org/api/v1/gems/mini_portile2.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: During a build, MiniPortile downloads configured source archives when they are missing locally.
  phase: build
aliases: []
registry: rubygems/mini_portile2
dependencies: []
id: "mini_portile2"
name: "mini_portile2"
kind: "package"
ecosystem: "rubygems"
vendor: "flavorjones"
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: Recipes supply the source URLs. Depending on the URL and proxy, the download can use HTTP, HTTPS or FTP.
  sources:
    - url: https://raw.githubusercontent.com/flavorjones/mini_portile/v2.8.9/lib/mini_portile2/mini_portile.rb
      title: mini_portile2 2.8.9 network behavior
      accessed: 2026-12-10
      published: null
      quote: OpenURI.open_uri(url, 'rb', params) do |io|
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Public-key authentication for this path has not been assessed.
  sources: []
summary: During a build, MiniPortile downloads configured source archives when they are missing locally.
last_verified: 2026-12-10
confidence: "primary"
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/flavorjones/mini_portile/v2.8.9/lib/mini_portile2/mini_portile.rb
    title: MiniPortile 2.8.9 source downloads
    published: null
    accessed: 2026-12-10
    quote: Net::HTTP
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: During a build, MiniPortile downloads configured source archives when they are missing locally.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Recipes supply the source URLs. Depending on the URL and proxy, the download can use HTTP, HTTPS or FTP.
        source_refs: []
      - role: client
        capability: signatures
        status: unknown
        note: Public-key authentication for this path has not been assessed.
        source_refs: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: HTTPS source archive downloads
    operation: tls
    plane: data
    applies_when: A native build uses MiniPortile to fetch an HTTPS source archive.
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
        target: rubygems/net-http
        version_constraint: MiniPortile 2.8.9 native build
        applies_when: A native build uses MiniPortile to fetch an HTTPS source archive.
        feature: HTTPS source archive downloads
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
        target: rubygems/net-http
        version_constraint: MiniPortile 2.8.9 native build
        applies_when: A native build uses MiniPortile to fetch an HTTPS source archive.
        feature: HTTPS source archive downloads
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

During a build, MiniPortile downloads configured source archives when they are missing locally.

Recipes supply the source URLs. Depending on the URL and proxy, the download can use HTTP, HTTPS or FTP.
