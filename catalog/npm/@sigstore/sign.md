---
schema_version: 3
description: Sigstore signing library.
description_source: https://registry.npmjs.org/@sigstore%2Fsign/latest
latest_known_version: 5.1.2
latest_known_version_source: https://registry.npmjs.org/%40sigstore%2Fsign/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: npm/@sigstore/sign
id: "@sigstore/sign"
name: "@sigstore/sign"
kind: "package"
ecosystem: "npm"
vendor: "sigstore"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "HTTPS negotiation depends on the configured Node.js runtime and the endpoint. Package metadata does not establish that result."
  sources:
    - url: "https://registry.npmjs.org/@sigstore%2Fsign/latest"
      title: "npm publisher metadata for @sigstore/sign"
      published: null
      accessed: "2026-12-03"
      quote: "Sigstore signing library"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The package accepts a caller-supplied signing implementation. The algorithm depends on that implementation."
  sources:
    - url: "https://raw.githubusercontent.com/sigstore/sigstore-js/main/packages/sign/README.md"
      title: "Sigstore JavaScript signing package README"
      published: null
      accessed: "2026-12-03"
      quote: "Every `BundleBuilder` must be instantiated with a `Signer` implementation."
summary: "The caller chooses the signing implementation and its algorithm."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: code-signing
scope_sources:
  - url: https://registry.npmjs.org/@sigstore%2Fsign/latest
    title: npm publisher metadata for @sigstore/sign
    published: null
    accessed: 2026-12-03
    quote: Sigstore signing library
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/sigstore/sigstore-js/main/packages/sign/README.md
    title: Sigstore JavaScript signing package README
    published: null
    accessed: 2026-12-03
    quote: Every `BundleBuilder` must be instantiated with a `Signer` implementation.
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/sigstore/sigstore-js/main/packages/sign/src/external/fetch.ts
    title: Sigstore signing service requests
    published: null
    accessed: 2026-12-10
    quote: make-fetch-happen
scopes:
  - id: code-signing
    label: Sigstore artifact signing
    operation: code-signing
    plane: update
    applies_when: The caller chooses the signing implementation and its algorithm.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: Sigstore signing service requests
    operation: tls
    plane: data
    applies_when: Signing operations that make HTTPS requests using the package’s external-service fetch helper.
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
        target: npm/make-fetch-happen
        version_constraint: make-fetch-happen dependency and default HTTPS transport
        applies_when: Signing operations that make HTTPS requests using the package’s external-service fetch helper.
        feature: Sigstore signing service requests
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
        target: npm/make-fetch-happen
        version_constraint: make-fetch-happen dependency and default HTTPS transport
        applies_when: Signing operations that make HTTPS requests using the package’s external-service fetch helper.
        feature: Sigstore signing service requests
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: npm/@gar/promise-retry
    constraint: ^1.0.2
    usage: runtime
    source: https://registry.npmjs.org/%40sigstore%2Fsign/5.1.2
    basis: declared
  - target: npm/@sigstore/bundle
    constraint: ^5.0.1
    usage: runtime
    source: https://registry.npmjs.org/%40sigstore%2Fsign/5.1.2
    basis: declared
  - target: npm/@sigstore/core
    constraint: ^4.0.0
    usage: runtime
    source: https://registry.npmjs.org/%40sigstore%2Fsign/5.1.2
    basis: declared
  - target: npm/@sigstore/protobuf-specs
    constraint: ^0.5.2
    usage: runtime
    source: https://registry.npmjs.org/%40sigstore%2Fsign/5.1.2
    basis: declared
  - target: npm/make-fetch-happen
    constraint: ^16.0.2
    usage: runtime
    source: https://registry.npmjs.org/%40sigstore%2Fsign/5.1.2
    basis: declared
  - target: npm/proc-log
    constraint: ^7.0.0
    usage: runtime
    source: https://registry.npmjs.org/%40sigstore%2Fsign/5.1.2
    basis: declared
---

The caller chooses the signing implementation and its algorithm.
