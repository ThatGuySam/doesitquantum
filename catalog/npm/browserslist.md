---
schema_version: 3
description: Share target browsers between different front-end tools, like Autoprefixer, Stylelint and babel-env-preset.
description_source: https://registry.npmjs.org/browserslist/latest
latest_known_version: 4.29.6
latest_known_version_source: https://registry.npmjs.org/browserslist/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: For development, the deprecated update-db option delegates registry lookups to update-browserslist-db.
  phase: build
aliases: []
registry: npm/browserslist
id: browserslist
name: browserslist
kind: package
ecosystem: npm
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: Ordinary browser target resolution uses local data. The CLI still handles the explicit update option.
  sources:
    - url: https://raw.githubusercontent.com/browserslist/browserslist/4.29.6/cli.js
      title: browserslist 4.29.6 network behavior
      accessed: 2026-12-10
      published: null
      quote: updateDb(function (str) {
    - url: https://github.com/browserslist/browserslist
      title: "Browserslist official repository"
      published: null
      accessed: "2026-12-11"
      quote: "The config to share target browsers and Node.js versions between different front-end tools."
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Public-key authentication for this path has not been assessed.
  sources: []
summary: For development, the deprecated update-db option delegates registry lookups to update-browserslist-db.
last_verified: 2026-12-11
confidence: primary
upstream_url: https://github.com/browserslist/browserslist
dependencies:
  - target: npm/baseline-browser-mapping
    constraint: ^2.11.37
    usage: runtime
    source: https://registry.npmjs.org/browserslist/4.29.6
    basis: declared
  - target: npm/caniuse-lite
    constraint: ^1.0.30001826
    usage: runtime
    source: https://registry.npmjs.org/browserslist/4.29.6
    basis: declared
  - target: npm/electron-to-chromium
    constraint: ^1.5.486
    usage: runtime
    source: https://registry.npmjs.org/browserslist/4.29.6
    basis: declared
  - target: npm/node-releases
    constraint: ^2.0.64
    usage: runtime
    source: https://registry.npmjs.org/browserslist/4.29.6
    basis: declared
  - target: npm/update-browserslist-db
    constraint: ^1.4.0
    usage: runtime
    source: https://raw.githubusercontent.com/browserslist/browserslist/4.29.6/cli.js
    basis: declared
    phase: build
  - target: npm/update-browserslist-db
    constraint: ^1.4.0
    usage: runtime
    source: https://registry.npmjs.org/browserslist/4.29.6
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/browserslist/browserslist/4.29.6/cli.js
    title: Browserslist 4.29.6 CLI registry refresh
    published: null
    accessed: 2026-12-10
    quote: require('update-browserslist-db')
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: For development, the deprecated update-db option delegates registry lookups to update-browserslist-db.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Ordinary browser target resolution uses local data. The CLI still handles the explicit update option.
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
    label: Browserslist CLI database refresh
    operation: tls
    plane: data
    applies_when: The user explicitly runs the deprecated Browserslist --update-db command on a project that uses npm and an HTTPS registry.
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
        target: npm/update-browserslist-db
        version_constraint: Browserslist 4.29.6 explicit --update-db
        applies_when: The user explicitly runs the deprecated Browserslist --update-db command on a project that uses npm and an HTTPS registry.
        feature: Browserslist CLI database refresh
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
        target: npm/update-browserslist-db
        version_constraint: Browserslist 4.29.6 explicit --update-db
        applies_when: The user explicitly runs the deprecated Browserslist --update-db command on a project that uses npm and an HTTPS registry.
        feature: Browserslist CLI database refresh
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

For development, the deprecated update-db option delegates registry lookups to update-browserslist-db.

Ordinary browser target resolution uses local data. The CLI still handles the explicit update option.
