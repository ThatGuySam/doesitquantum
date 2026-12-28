---
schema_version: 3
description: "This Go library reads and writes properties files and can load them from URLs."
description_source: https://raw.githubusercontent.com/magiconair/properties/v1.19.0/README.md
latest_known_version: v1.19.0
latest_known_version_source: https://proxy.golang.org/github.com/magiconair/properties/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: Besides local .properties parsing, LoadURL fetches properties over HTTP(S) via net/http.
aliases: []
registry: go/github.com/magiconair/properties
id: github.com/magiconair/properties
name: github.com/magiconair/properties
kind: package
ecosystem: go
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
summary: Besides local .properties parsing, LoadURL fetches properties over HTTP(S) via net/http.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/magiconair/properties
dependencies: []
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/magiconair/properties/v1.19.0/load.go
    title: Go properties URL loader
    published: null
    accessed: 2026-12-10
    quote: resp, err := http.Get(url)
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: Besides local .properties parsing, LoadURL fetches properties over HTTP(S) via net/http.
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
    label: Go properties URL loader
    operation: tls
    plane: data
    applies_when: Loading a properties file from an HTTPS URL using LoadURL.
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
        target: go/net/http
        version_constraint: Standard Go HTTP client
        applies_when: Loading a properties file from an HTTPS URL using LoadURL.
        feature: Go properties URL loader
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
        target: go/net/http
        version_constraint: Standard Go HTTP client
        applies_when: Loading a properties file from an HTTPS URL using LoadURL.
        feature: Go properties URL loader
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

Besides local .properties parsing, LoadURL fetches properties over HTTP(S) via net/http.
