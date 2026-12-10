---
schema_version: 3
description: Resolve like require.resolve() on behalf of files asynchronously and synchronously.
description_source: https://registry.npmjs.org/resolve/latest
latest_known_version: 1.22.14
latest_known_version_source: https://registry.npmjs.org/resolve/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package resolves module references against paths and caller-provided file readers.
aliases: []
registry: npm/resolve
dependencies:
  - target: npm/es-errors
    constraint: ^1.3.0
    usage: runtime
    source: https://registry.npmjs.org/resolve/1.22.14
    basis: declared
  - target: npm/is-core-module
    constraint: ^2.18.0
    usage: runtime
    source: https://registry.npmjs.org/resolve/1.22.14
    basis: declared
  - target: npm/path-parse
    constraint: ^1.0.7
    usage: runtime
    source: https://registry.npmjs.org/resolve/1.22.14
    basis: declared
  - target: npm/supports-preserve-symlinks-flag
    constraint: ^1.0.0
    usage: runtime
    source: https://registry.npmjs.org/resolve/1.22.14
    basis: declared
id: "resolve"
name: "resolve"
kind: "package"
ecosystem: "npm"
vendor: "browserify"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://registry.npmjs.org/resolve/latest
      title: npm publisher metadata for resolve
      published: null
      accessed: 2026-12-03
      quote: resolve like require.resolve() on behalf of files asynchronously and synchronously
    - url: https://registry.npmjs.org/resolve/1.22.14
      title: npm package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: resolve like require.resolve() on behalf of files asynchronously and synchronously
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://registry.npmjs.org/resolve/latest
      title: npm publisher metadata for resolve
      published: null
      accessed: 2026-12-03
      quote: resolve like require.resolve() on behalf of files asynchronously and synchronously
    - url: https://registry.npmjs.org/resolve/1.22.14
      title: npm package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: resolve like require.resolve() on behalf of files asynchronously and synchronously
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
