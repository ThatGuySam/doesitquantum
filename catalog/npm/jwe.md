---
schema_version: 2
id: "jwe"
name: "jwe"
kind: "package"
ecosystem: "npm"
vendor: "dwyl"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "The source revision identified by the npm 1.0.0 release is a placeholder without a JWE implementation."
  sources:
    - url: "https://raw.githubusercontent.com/dwyl/jwe/f566b53aa95b6b37a001b6bcb8eb68643579c084/README.md"
      title: "README at the published jwe 1.0.0 source revision"
      published: null
      accessed: "2026-12-03"
      quote: "This module has not *yet* been written"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://registry.npmjs.org/jwe/latest"
      title: "npm publisher metadata for jwe"
      published: null
      accessed: "2026-12-03"
      quote: "JS Implementation of JWE RFC 7516 for Node.js & Browser"
summary: "The npm 1.0.0 release is a placeholder for a JWE implementation."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: file-encryption
scope_sources:
  - url: https://raw.githubusercontent.com/dwyl/jwe/f566b53aa95b6b37a001b6bcb8eb68643579c084/README.md
    title: README at the published jwe 1.0.0 source revision
    published: null
    accessed: '2026-12-03'
    quote: This module has not *yet* been written
    id: key-exchange-1
  - url: https://registry.npmjs.org/jwe/latest
    title: npm publisher metadata for jwe
    published: null
    accessed: '2026-12-03'
    quote: JS Implementation of JWE RFC 7516 for Node.js & Browser
    id: signatures-1
scopes:
  - id: file-encryption
    label: JOSE encrypted message handling
    operation: file-encryption
    plane: at-rest
    applies_when: The npm 1.0.0 release is a placeholder for a JWE implementation.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: not-applicable
        note: The source revision identified by the npm 1.0.0 release is a placeholder without a JWE implementation.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-applicable
        note: The npm 1.0.0 release is a placeholder for a JWE implementation.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

The npm 1.0.0 release is a placeholder for a JWE implementation.
