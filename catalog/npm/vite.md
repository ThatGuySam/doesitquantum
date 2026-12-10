---
schema_version: 3
description: Native-ESM powered web dev build tool.
description_source: https://registry.npmjs.org/vite/latest
latest_known_version: 8.4.2
latest_known_version_source: https://registry.npmjs.org/vite/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: Vite runs HTTP and WebSocket servers for development and can proxy requests to other hosts.
aliases: []
registry: npm/vite
id: vite
name: vite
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
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Vite runs HTTP and WebSocket servers for development and can proxy requests to other hosts.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/vitejs/vite.git
dependencies:
  - target: npm/@types/node
    constraint: ^20.19.0 || >=22.12.0
    usage: possible
    source: https://registry.npmjs.org/vite/8.4.2
    basis: declared
  - target: npm/@vitejs/devtools
    constraint: ^0.7.1 || ^0.8.0 || ^0.9.0
    usage: possible
    source: https://registry.npmjs.org/vite/8.4.2
    basis: declared
  - target: npm/esbuild
    constraint: ^0.27.0 || ^0.28.0
    usage: possible
    source: https://registry.npmjs.org/vite/8.4.2
    basis: declared
  - target: npm/fsevents
    constraint: ~2.3.3
    usage: possible
    source: https://registry.npmjs.org/vite/8.4.2
    basis: declared
  - target: npm/jiti
    constraint: ">=1.21.0"
    usage: possible
    source: https://registry.npmjs.org/vite/8.4.2
    basis: declared
  - target: npm/less
    constraint: ^4.0.0
    usage: possible
    source: https://registry.npmjs.org/vite/8.4.2
    basis: declared
  - target: npm/lightningcss
    constraint: ^1.33.0
    usage: runtime
    source: https://registry.npmjs.org/vite/8.4.2
    basis: declared
  - target: npm/napi-windows-process-start-time
    constraint: ^0.1.0
    usage: possible
    source: https://registry.npmjs.org/vite/8.4.2
    basis: declared
  - target: npm/picomatch
    constraint: ^4.0.7
    usage: runtime
    source: https://registry.npmjs.org/vite/8.4.2
    basis: declared
  - target: npm/postcss
    constraint: ^8.5.34
    usage: runtime
    source: https://registry.npmjs.org/vite/8.4.2
    basis: declared
  - target: npm/rolldown
    constraint: ~1.4.0
    usage: runtime
    source: https://registry.npmjs.org/vite/8.4.2
    basis: declared
  - target: npm/sass
    constraint: ^1.70.0
    usage: possible
    source: https://registry.npmjs.org/vite/8.4.2
    basis: declared
  - target: npm/sass-embedded
    constraint: ^1.70.0
    usage: possible
    source: https://registry.npmjs.org/vite/8.4.2
    basis: declared
  - target: npm/stylus
    constraint: ">=0.54.8"
    usage: possible
    source: https://registry.npmjs.org/vite/8.4.2
    basis: declared
  - target: npm/sugarss
    constraint: ^5.0.0
    usage: possible
    source: https://registry.npmjs.org/vite/8.4.2
    basis: declared
  - target: npm/terser
    constraint: ^5.16.0
    usage: possible
    source: https://registry.npmjs.org/vite/8.4.2
    basis: declared
  - target: npm/tinyglobby
    constraint: ^0.2.17
    usage: runtime
    source: https://registry.npmjs.org/vite/8.4.2
    basis: declared
  - target: npm/tsx
    constraint: ^4.8.1
    usage: possible
    source: https://registry.npmjs.org/vite/8.4.2
    basis: declared
  - target: npm/yaml
    constraint: ^2.4.2
    usage: possible
    source: https://registry.npmjs.org/vite/8.4.2
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/vitejs/vite/v8.4.2/packages/vite/src/node/http.ts
    title: Vite HTTPS listener
    published: null
    accessed: 2026-12-10
    quote: node:https
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: Vite runs HTTP and WebSocket servers for development and can proxy requests to other hosts.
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
    label: Vite HTTPS listener
    operation: tls
    plane: data
    applies_when: Vite dev server when explicitly configured to serve HTTPS.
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
        target: runtime/nodejs
        version_constraint: Provider used by the cited transport path
        applies_when: Vite dev server when explicitly configured to serve HTTPS.
        feature: Vite HTTPS listener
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
        target: runtime/nodejs
        version_constraint: Provider used by the cited transport path
        applies_when: Vite dev server when explicitly configured to serve HTTPS.
        feature: Vite HTTPS listener
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

Vite runs HTTP and WebSocket servers for development and can proxy requests to other hosts.
