---
schema_version: 3
description: Noble hashes implements hash functions, message authentication codes and key derivation functions in JavaScript.
description_source: https://raw.githubusercontent.com/paulmillr/noble-hashes/46049eca89d373665b062ff5f28801736aa0d29c/README.md
latest_known_version: 2.5.1
latest_known_version_source: https://registry.npmjs.org/%40noble%2Fhashes/latest
latest_known_version_checked: 2026-12-29
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: unreviewed
  reason: Optional third-party benchmarks invoke npm ci, which requires a lockfile before it can install packages.
  phase: build
aliases: []
registry: npm/@noble/hashes
id: "@noble/hashes"
name: "@noble/hashes"
kind: package
ecosystem: npm
vendor: Paul Miller
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-applicable
  note: Local hash and key derivation functions do not negotiate a session key.
  since_version: null
  algorithm: null
  sources:
    - url: https://raw.githubusercontent.com/paulmillr/noble-hashes/46049eca89d373665b062ff5f28801736aa0d29c/README.md
      title: Noble hashes 2.5.1 library scope
      published: null
      accessed: 2026-12-29
      quote: Audited & minimal JS implementation of hash functions, MACs and KDFs.
    - url: https://raw.githubusercontent.com/paulmillr/noble-hashes/46049eca89d373665b062ff5f28801736aa0d29c/package.json
      title: Noble hashes 2.5.1 optional benchmark scripts
      published: null
      accessed: 2026-12-29
      quote: |-
        "benchmark:thirdparty": "cd benchmark/thirdparty; npm ci; JSBT_BENCHMARK_DIMENSIONS='algorithm,buffer,library' node hashes.ts",
            "benchmark:thirdparty-scrypt": "cd benchmark/thirdparty; npm ci; JSBT_BENCHMARK_DIMENSIONS='iters,library' FILTER='async' node scrypt.ts",
    - url: https://raw.githubusercontent.com/npm/cli/v12.2.3/docs/lib/content/commands/npm-ci.md
      title: npm ci lockfile requirement
      published: null
      accessed: 2026-12-29
      quote: "* The project **must** have an existing `package-lock.json`."
signatures:
  status: not-applicable
  note: A message authentication code uses a shared key. The library role is separate from package signing.
  since_version: null
  algorithm: null
  sources:
    - url: https://raw.githubusercontent.com/paulmillr/noble-hashes/46049eca89d373665b062ff5f28801736aa0d29c/README.md
      title: Noble hashes 2.5.1 library scope
      published: null
      accessed: 2026-12-29
      quote: Audited & minimal JS implementation of hash functions, MACs and KDFs.
    - url: https://raw.githubusercontent.com/paulmillr/noble-hashes/46049eca89d373665b062ff5f28801736aa0d29c/README.md
      title: Noble development dependencies
      published: null
      accessed: 2026-12-29
      quote: "- **Dev dependencies** are excluded from end-user installs; they’re only used for development and build steps."
summary: The library performs local hashing, message authentication and key derivation. Optional benchmark setup delegates dependency installation to npm when a lockfile is available.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: tool/npm
    constraint: npm ci during optional third-party benchmarks when a lockfile is available
    usage: possible
    basis: declared
    phase: build
    source: https://raw.githubusercontent.com/paulmillr/noble-hashes/46049eca89d373665b062ff5f28801736aa0d29c/package.json
---

The library performs local hashing, message authentication and key derivation. Optional benchmark setup delegates dependency installation to npm when a lockfile is available.
