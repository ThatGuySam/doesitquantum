---
schema_version: 3
description: Sigstore signing library.
description_source: https://registry.npmjs.org/@sigstore%2Fsign/latest
latest_known_version: 5.1.3
latest_known_version_source: https://registry.npmjs.org/%40sigstore%2Fsign/latest
latest_known_version_checked: 2026-12-16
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
summary: Sigstore’s built-in FulcioSigner uses ECDSA P-256 for artifacts when the caller omits keyHolder. A custom signer can use another algorithm.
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
  - id: fulcio-ephemeral-1
    url: https://raw.githubusercontent.com/sigstore/sigstore-js/93deb34e287a2b91a25bc319465995a704618120/packages/sign/src/signer/fulcio/index.ts
    title: Sigstore 5.1.3 FulcioSigner
    published: null
    accessed: '2026-12-29'
    quote: this.keyHolder = options.keyHolder || new EphemeralSigner();
  - id: fulcio-ephemeral-2
    url: https://raw.githubusercontent.com/sigstore/sigstore-js/93deb34e287a2b91a25bc319465995a704618120/packages/sign/src/signer/fulcio/index.ts
    title: Sigstore 5.1.3 FulcioSigner
    published: null
    accessed: '2026-12-29'
    quote: "// Generate artifact signature\n    const signature = await this.keyHolder.sign(data);"
  - id: fulcio-ephemeral-3
    url: https://raw.githubusercontent.com/sigstore/sigstore-js/93deb34e287a2b91a25bc319465995a704618120/packages/sign/src/signer/fulcio/ephemeral.ts
    title: Sigstore 5.1.3 ephemeral EC signer
    published: null
    accessed: '2026-12-29'
    quote: "const EC_KEYPAIR_TYPE = 'ec';\nconst P256_CURVE = 'P-256';"
  - id: fulcio-ephemeral-4
    url: https://raw.githubusercontent.com/sigstore/sigstore-js/93deb34e287a2b91a25bc319465995a704618120/packages/sign/src/signer/fulcio/ephemeral.ts
    title: Sigstore 5.1.3 ephemeral EC signer
    published: null
    accessed: '2026-12-29'
    quote: "this.keypair = generateKeyPairSync(EC_KEYPAIR_TYPE, {\n      namedCurve: P256_CURVE,"
  - id: fulcio-ephemeral-5
    url: https://raw.githubusercontent.com/sigstore/sigstore-js/93deb34e287a2b91a25bc319465995a704618120/packages/sign/src/signer/fulcio/ephemeral.ts
    title: Sigstore 5.1.3 ephemeral EC signer
    published: null
    accessed: '2026-12-29'
    quote: const signature = sign('sha256', data, this.keypair.privateKey);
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
  - id: fulcio-ephemeral
    label: Fulcio artifact signing with the built-in ephemeral key
    operation: code-signing
    plane: update
    roles:
      - local
    role_coverage: complete
    applies_when: The caller uses FulcioSigner without supplying a keyHolder in @sigstore/sign 5.1.3.
    role_source_refs:
      - fulcio-ephemeral-1
      - fulcio-ephemeral-2
    claims:
      - role: local
        capability: signatures
        status: not-pq
        basis: primary
        algorithm: ECDSA P-256
        since_version: null
        note: FulcioSigner signs the artifact with a P-256 EC key and SHA-256. A custom key holder or a different signer can use a different algorithm.
        source_refs:
          - fulcio-ephemeral-1
          - fulcio-ephemeral-2
          - fulcio-ephemeral-3
          - fulcio-ephemeral-4
          - fulcio-ephemeral-5
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: npm/@gar/promise-retry
    constraint: ^1.0.2
    usage: runtime
    source: https://registry.npmjs.org/%40sigstore%2Fsign/5.1.3
    basis: declared
  - target: npm/@sigstore/bundle
    constraint: ^5.0.1
    usage: runtime
    source: https://registry.npmjs.org/%40sigstore%2Fsign/5.1.3
    basis: declared
  - target: npm/@sigstore/core
    constraint: ^4.0.2
    usage: runtime
    source: https://registry.npmjs.org/%40sigstore%2Fsign/5.1.3
    basis: declared
  - target: npm/@sigstore/protobuf-specs
    constraint: ^0.5.2
    usage: runtime
    source: https://registry.npmjs.org/%40sigstore%2Fsign/5.1.3
    basis: declared
  - target: npm/make-fetch-happen
    constraint: ^16.0.2
    usage: runtime
    source: https://registry.npmjs.org/%40sigstore%2Fsign/5.1.3
    basis: declared
  - target: npm/proc-log
    constraint: ^7.0.0
    usage: runtime
    source: https://registry.npmjs.org/%40sigstore%2Fsign/5.1.3
    basis: declared
---

Sigstore’s built-in FulcioSigner uses ECDSA P-256 for artifacts when the caller omits keyHolder. A custom signer can use another algorithm.
