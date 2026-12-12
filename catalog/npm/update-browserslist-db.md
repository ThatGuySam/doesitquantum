---
schema_version: 3
description: CLI tool to update caniuse-lite to refresh target browsers from Browserslist config.
description_source: https://registry.npmjs.org/update-browserslist-db/latest
latest_known_version: 1.4.0
latest_known_version_source: https://registry.npmjs.org/update-browserslist-db/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The tool uses a package manager to download updated caniuse-lite data from the registry.
aliases: []
registry: npm/update-browserslist-db
id: update-browserslist-db
name: update-browserslist-db
kind: package
ecosystem: npm
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/browserslist/update-db
      title: "Browserslist update-db repository"
      published: null
      accessed: "2026-12-12"
      quote: "CLI tool to update caniuse-lite to refresh target browsers from Browserslist config"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The tool uses a package manager to download updated caniuse-lite data from the registry.
last_verified: 2026-12-12
confidence: unverified
upstream_url: https://github.com/browserslist/update-db
dependencies:
  - target: npm/browserslist
    constraint: ">= 4.21.0"
    usage: possible
    source: https://registry.npmjs.org/update-browserslist-db/1.4.0
    basis: declared
  - target: npm/escalade
    constraint: ^3.2.0
    usage: runtime
    source: https://registry.npmjs.org/update-browserslist-db/1.4.0
    basis: declared
  - target: npm/picocolors
    constraint: ^1.1.1
    usage: runtime
    source: https://registry.npmjs.org/update-browserslist-db/1.4.0
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/browserslist/update-db/1.4.0/index.js
    title: update-browserslist-db 1.4.0 package-manager selection
    published: null
    accessed: 2026-12-10
    quote: npm show caniuse-lite --json
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: The tool uses a package manager to download updated caniuse-lite data from the registry.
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
    label: Registry refresh using npm
    operation: tls
    plane: data
    applies_when: The developer runs update-browserslist-db with an npm lockfile and npm is configured to use an HTTPS registry.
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
        target: tool/npm
        version_constraint: update-browserslist-db 1.4.0 selecting npm
        applies_when: The developer runs update-browserslist-db with an npm lockfile and npm is configured to use an HTTPS registry.
        feature: Registry refresh using npm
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
        target: tool/npm
        version_constraint: update-browserslist-db 1.4.0 selecting npm
        applies_when: The developer runs update-browserslist-db with an npm lockfile and npm is configured to use an HTTPS registry.
        feature: Registry refresh using npm
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

The tool uses a package manager to download updated caniuse-lite data from the registry.
