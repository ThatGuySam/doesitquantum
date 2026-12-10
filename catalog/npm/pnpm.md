---
schema_version: 3
description: Fast, disk space efficient package manager.
description_source: https://registry.npmjs.org/pnpm/latest
latest_known_version: 12.28.0
latest_known_version_source: https://registry.npmjs.org/pnpm/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: npm/pnpm
id: "pnpm"
name: "pnpm"
kind: "package"
ecosystem: "npm"
vendor: "pnpm"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Node.js tls and registry fetch."
  sources:
    - url: "https://registry.npmjs.org/pnpm/latest"
      title: "npm publisher metadata for pnpm"
      published: null
      accessed: "2026-12-03"
      quote: "Fast, disk space efficient package manager"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Node.js tls and registry fetch."
  sources:
    - url: "https://registry.npmjs.org/pnpm/latest"
      title: "npm publisher metadata for pnpm"
      published: null
      accessed: "2026-12-03"
      quote: "Fast, disk space efficient package manager"
summary: "Check Node.js tls and registry fetch for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://registry.npmjs.org/pnpm/latest
    title: npm publisher metadata for pnpm
    published: null
    accessed: 2026-12-03
    quote: Fast, disk space efficient package manager
    id: key-exchange-1
  - url: https://registry.npmjs.org/pnpm/latest
    title: npm publisher metadata for pnpm
    published: null
    accessed: 2026-12-03
    quote: Fast, disk space efficient package manager
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/pnpm/pnpm/v12.28.0/pnpm/crates/network/src/client_builder.rs
    title: pnpm native HTTP client
    published: null
    accessed: 2026-12-10
    quote: reqwest::Client
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: Check Node.js tls and registry fetch for the effective algorithms.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from Node.js tls and registry fetch.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: pnpm native HTTP client
    operation: tls
    plane: data
    applies_when: HTTPS on the native pnpm build and its configured network client.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-3
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: crates/reqwest
        version_constraint: Provider used by the cited transport path
        applies_when: HTTPS on the native pnpm build and its configured network client.
        feature: pnpm native HTTP client
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: crates/reqwest
        version_constraint: Provider used by the cited transport path
        applies_when: HTTPS on the native pnpm build and its configured network client.
        feature: pnpm native HTTP client
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: npm/@pnpm/exe.android-arm64
    constraint: 12.28.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.28.0
    basis: declared
  - target: npm/@pnpm/exe.android-x64
    constraint: 12.28.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.28.0
    basis: declared
  - target: npm/@pnpm/exe.darwin-arm64
    constraint: 12.28.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.28.0
    basis: declared
  - target: npm/@pnpm/exe.darwin-x64
    constraint: 12.28.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.28.0
    basis: declared
  - target: npm/@pnpm/exe.freebsd-x64
    constraint: 12.28.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.28.0
    basis: declared
  - target: npm/@pnpm/exe.linux-arm64
    constraint: 12.28.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.28.0
    basis: declared
  - target: npm/@pnpm/exe.linux-arm64-musl
    constraint: 12.28.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.28.0
    basis: declared
  - target: npm/@pnpm/exe.linux-loong64
    constraint: 12.28.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.28.0
    basis: declared
  - target: npm/@pnpm/exe.linux-ppc64
    constraint: 12.28.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.28.0
    basis: declared
  - target: npm/@pnpm/exe.linux-riscv64
    constraint: 12.28.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.28.0
    basis: declared
  - target: npm/@pnpm/exe.linux-s390x
    constraint: 12.28.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.28.0
    basis: declared
  - target: npm/@pnpm/exe.linux-x64
    constraint: 12.28.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.28.0
    basis: declared
  - target: npm/@pnpm/exe.linux-x64-musl
    constraint: 12.28.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.28.0
    basis: declared
  - target: npm/@pnpm/exe.netbsd-x64
    constraint: 12.28.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.28.0
    basis: declared
  - target: npm/@pnpm/exe.win32-arm64
    constraint: 12.28.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.28.0
    basis: declared
  - target: npm/@pnpm/exe.win32-x64
    constraint: 12.28.0
    usage: possible
    source: https://registry.npmjs.org/pnpm/12.28.0
    basis: declared
---

Check Node.js tls and registry fetch for the effective algorithms.
