---
schema_version: 3
description: An authorization library that supports access control models like ACL, RBAC, ABAC in Node.JS.
description_source: https://registry.npmjs.org/casbin/latest
latest_known_version: 5.51.1
latest_known_version_source: https://registry.npmjs.org/casbin/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: npm/casbin
dependencies:
  - target: npm/@casbin/expression-eval
    constraint: ^5.3.0
    usage: runtime
    source: https://registry.npmjs.org/casbin/5.51.1
    basis: declared
  - target: npm/await-lock
    constraint: ^2.0.1
    usage: runtime
    source: https://registry.npmjs.org/casbin/5.51.1
    basis: declared
  - target: npm/buffer
    constraint: ^6.0.3
    usage: runtime
    source: https://registry.npmjs.org/casbin/5.51.1
    basis: declared
  - target: npm/csv-parse
    constraint: ^5.5.6
    usage: runtime
    source: https://registry.npmjs.org/casbin/5.51.1
    basis: declared
  - target: npm/minimatch
    constraint: ^10.2.1
    usage: runtime
    source: https://registry.npmjs.org/casbin/5.51.1
    basis: declared
id: "casbin"
name: "casbin"
kind: "package"
ecosystem: "npm"
vendor: "apache"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://registry.npmjs.org/casbin/latest"
      title: "npm publisher metadata for casbin"
      published: null
      accessed: "2026-12-03"
      quote: "An authorization library that supports access control models like ACL, RBAC, ABAC in Node.JS"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://registry.npmjs.org/casbin/latest"
      title: "npm publisher metadata for casbin"
      published: null
      accessed: "2026-12-03"
      quote: "An authorization library that supports access control models like ACL, RBAC, ABAC in Node.JS"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
