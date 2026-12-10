---
schema_version: 3
description: Another JSON Schema Validator.
description_source: https://registry.npmjs.org/ajv/latest
latest_known_version: 8.20.0
latest_known_version_source: https://registry.npmjs.org/ajv/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package validates caller-supplied data with locally available schemas or a caller-provided loader.
aliases: []
registry: npm/ajv
dependencies:
  - target: npm/fast-deep-equal
    constraint: ^3.1.3
    usage: runtime
    source: https://registry.npmjs.org/ajv/8.20.0
    basis: declared
  - target: npm/fast-uri
    constraint: ^3.0.1
    usage: runtime
    source: https://registry.npmjs.org/ajv/8.20.0
    basis: declared
  - target: npm/json-schema-traverse
    constraint: ^1.0.0
    usage: runtime
    source: https://registry.npmjs.org/ajv/8.20.0
    basis: declared
  - target: npm/require-from-string
    constraint: ^2.0.2
    usage: runtime
    source: https://registry.npmjs.org/ajv/8.20.0
    basis: declared
id: "ajv"
name: "ajv"
kind: "package"
ecosystem: "npm"
vendor: "ajv-validator"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://registry.npmjs.org/ajv/latest
      title: npm publisher metadata for ajv
      published: null
      accessed: 2026-12-03
      quote: Another JSON Schema Validator
    - url: https://registry.npmjs.org/ajv/8.20.0
      title: npm package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Another JSON Schema Validator
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://registry.npmjs.org/ajv/latest
      title: npm publisher metadata for ajv
      published: null
      accessed: 2026-12-03
      quote: Another JSON Schema Validator
    - url: https://registry.npmjs.org/ajv/8.20.0
      title: npm package publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Another JSON Schema Validator
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
