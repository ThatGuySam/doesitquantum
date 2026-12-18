---
schema_version: 3
description: TypeScript is a language for application scale JavaScript development.
description_source: https://registry.npmjs.org/typescript/latest
latest_known_version: 7.1.2
latest_known_version_source: https://registry.npmjs.org/typescript/latest
latest_known_version_checked: 2026-12-18
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: npm/typescript
dependencies:
  - target: npm/@typescript/typescript-aix-ppc64
    constraint: 7.1.2
    usage: possible
    source: https://registry.npmjs.org/typescript/7.1.2
    basis: declared
  - target: npm/@typescript/typescript-android-arm64
    constraint: 7.1.2
    usage: possible
    source: https://registry.npmjs.org/typescript/7.1.2
    basis: declared
  - target: npm/@typescript/typescript-darwin-arm64
    constraint: 7.1.2
    usage: possible
    source: https://registry.npmjs.org/typescript/7.1.2
    basis: declared
  - target: npm/@typescript/typescript-darwin-x64
    constraint: 7.1.2
    usage: possible
    source: https://registry.npmjs.org/typescript/7.1.2
    basis: declared
  - target: npm/@typescript/typescript-freebsd-arm64
    constraint: 7.1.2
    usage: possible
    source: https://registry.npmjs.org/typescript/7.1.2
    basis: declared
  - target: npm/@typescript/typescript-freebsd-x64
    constraint: 7.1.2
    usage: possible
    source: https://registry.npmjs.org/typescript/7.1.2
    basis: declared
  - target: npm/@typescript/typescript-linux-arm
    constraint: 7.1.2
    usage: possible
    source: https://registry.npmjs.org/typescript/7.1.2
    basis: declared
  - target: npm/@typescript/typescript-linux-arm64
    constraint: 7.1.2
    usage: possible
    source: https://registry.npmjs.org/typescript/7.1.2
    basis: declared
  - target: npm/@typescript/typescript-linux-loong64
    constraint: 7.1.2
    usage: possible
    source: https://registry.npmjs.org/typescript/7.1.2
    basis: declared
  - target: npm/@typescript/typescript-linux-mips64el
    constraint: 7.1.2
    usage: possible
    source: https://registry.npmjs.org/typescript/7.1.2
    basis: declared
  - target: npm/@typescript/typescript-linux-ppc64
    constraint: 7.1.2
    usage: possible
    source: https://registry.npmjs.org/typescript/7.1.2
    basis: declared
  - target: npm/@typescript/typescript-linux-riscv64
    constraint: 7.1.2
    usage: possible
    source: https://registry.npmjs.org/typescript/7.1.2
    basis: declared
  - target: npm/@typescript/typescript-linux-s390x
    constraint: 7.1.2
    usage: possible
    source: https://registry.npmjs.org/typescript/7.1.2
    basis: declared
  - target: npm/@typescript/typescript-linux-x64
    constraint: 7.1.2
    usage: possible
    source: https://registry.npmjs.org/typescript/7.1.2
    basis: declared
  - target: npm/@typescript/typescript-netbsd-arm64
    constraint: 7.1.2
    usage: possible
    source: https://registry.npmjs.org/typescript/7.1.2
    basis: declared
  - target: npm/@typescript/typescript-netbsd-x64
    constraint: 7.1.2
    usage: possible
    source: https://registry.npmjs.org/typescript/7.1.2
    basis: declared
  - target: npm/@typescript/typescript-openbsd-arm64
    constraint: 7.1.2
    usage: possible
    source: https://registry.npmjs.org/typescript/7.1.2
    basis: declared
  - target: npm/@typescript/typescript-openbsd-x64
    constraint: 7.1.2
    usage: possible
    source: https://registry.npmjs.org/typescript/7.1.2
    basis: declared
  - target: npm/@typescript/typescript-sunos-x64
    constraint: 7.1.2
    usage: possible
    source: https://registry.npmjs.org/typescript/7.1.2
    basis: declared
  - target: npm/@typescript/typescript-win32-arm64
    constraint: 7.1.2
    usage: possible
    source: https://registry.npmjs.org/typescript/7.1.2
    basis: declared
  - target: npm/@typescript/typescript-win32-x64
    constraint: 7.1.2
    usage: possible
    source: https://registry.npmjs.org/typescript/7.1.2
    basis: declared
id: "typescript"
name: "typescript"
kind: "package"
ecosystem: "npm"
vendor: "microsoft"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://registry.npmjs.org/typescript/latest"
      title: "npm publisher metadata for typescript"
      published: null
      accessed: "2026-12-03"
      quote: "TypeScript is a language for application scale JavaScript development"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://registry.npmjs.org/typescript/latest"
      title: "npm publisher metadata for typescript"
      published: null
      accessed: "2026-12-03"
      quote: "TypeScript is a language for application scale JavaScript development"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/microsoft/typescript-go/typescript/v7.0.2/internal/project/ata/ata.go
    title: npm/typescript · upstream transport selection
    published: null
    accessed: 2026-12-10
    quote: ti.host.NpmInstall(ti.typingsLocation, npmArgs)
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
    label: Language-server automatic type acquisition
    operation: tls
    plane: data
    applies_when: When TypeScript 7 language-server automatic type acquisition invokes npm to install typings and npm uses an HTTPS registry. The tsc compile command has a separate local scope.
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
        version_constraint: Documented conditional transport
        applies_when: When TypeScript 7 language-server automatic type acquisition invokes npm to install typings and npm uses an HTTPS registry. The tsc compile command has a separate local scope.
        feature: Language-server automatic type acquisition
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
        version_constraint: Documented conditional transport
        applies_when: When TypeScript 7 language-server automatic type acquisition invokes npm to install typings and npm uses an HTTPS registry. The tsc compile command has a separate local scope.
        feature: Language-server automatic type acquisition
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

No public-key cryptography in the package’s documented role.
