---
schema_version: 3
description: Bun is a JavaScript runtime, bundler, package manager, and test runner.
description_source: https://bun.com/docs
latest_known_version: bun-v1.4.5
latest_known_version_source: https://api.github.com/repos/oven-sh/bun/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "bun"
name: "Bun"
kind: "runtime"
ecosystem: "runtime"
vendor: "Bun"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "inherits from: boringssl at the revision pinned by Bun 1.4.5, whose node:tls default uses the library’s hybrid-first group list."
  sources:
    - url: "https://bun.com/docs/runtime/nodejs-compat"
      title: "Node.js Compatibility | Bun Docs"
      published: null
      accessed: "2026-12-03"
      quote: "Bun uses BoringSSL"
    - url: "https://raw.githubusercontent.com/oven-sh/bun/bun-v1.4.5/src/js/node/tls.ts"
      title: "raw.githubusercontent.com/oven-sh/bun/bun-v1.4.5/src/js/node/tls.ts"
      published: null
      accessed: "2026-12-03"
      quote: "DEFAULT_ECDH_CURVE = \"auto\""
    - url: "https://raw.githubusercontent.com/oven-sh/bun/bun-v1.4.5/src/runtime/socket/SSLConfig.rs"
      title: "raw.githubusercontent.com/oven-sh/bun/bun-v1.4.5/src/runtime/socket/SSLConfig.rs"
      published: null
      accessed: "2026-12-03"
      quote: "use the library's default group list"
    - url: "https://raw.githubusercontent.com/oven-sh/bun/bun-v1.4.5/scripts/build/deps/boringssl.ts"
      title: "raw.githubusercontent.com/oven-sh/bun/bun-v1.4.5/scripts/build/deps/boringssl.ts"
      published: null
      accessed: "2026-12-03"
      quote: "const BORINGSSL_COMMIT = \"fe703e9faa3bfd22b04eb192066856557b7e015c\""
    - url: "https://raw.githubusercontent.com/oven-sh/boringssl/fe703e9faa3bfd22b04eb192066856557b7e015c/ssl/ssl_key_share.cc"
      title: "raw.githubusercontent.com/oven-sh/boringssl/fe703e9faa3bfd22b04eb192066856557b7e015c/ssl/ssl_key_share.cc"
      published: null
      accessed: "2026-12-03"
      quote: "kDefaultSupportedGroupIds[] = { SSL_GROUP_X25519_MLKEM768,"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The release’s TLS signature selection and matching credentials were not established."
  sources: []
summary: "Check the TLS handshake independently of Bun’s WebCrypto methods."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://bun.com/docs/runtime/nodejs-compat
    title: Node.js Compatibility | Bun Docs
    published: null
    accessed: '2026-12-03'
    quote: Bun uses BoringSSL
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.4.5/src/js/node/tls.ts
    title: raw.githubusercontent.com/oven-sh/bun/bun-v1.4.5/src/js/node/tls.ts
    published: null
    accessed: '2026-12-03'
    quote: DEFAULT_ECDH_CURVE = "auto"
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.4.5/src/runtime/socket/SSLConfig.rs
    title: raw.githubusercontent.com/oven-sh/bun/bun-v1.4.5/src/runtime/socket/SSLConfig.rs
    published: null
    accessed: '2026-12-03'
    quote: use the library's default group list
    id: key-exchange-3
  - url: https://raw.githubusercontent.com/oven-sh/bun/bun-v1.4.5/scripts/build/deps/boringssl.ts
    title: raw.githubusercontent.com/oven-sh/bun/bun-v1.4.5/scripts/build/deps/boringssl.ts
    published: null
    accessed: '2026-12-03'
    quote: const BORINGSSL_COMMIT = "fe703e9faa3bfd22b04eb192066856557b7e015c"
    id: key-exchange-4
  - url: https://raw.githubusercontent.com/oven-sh/boringssl/fe703e9faa3bfd22b04eb192066856557b7e015c/ssl/ssl_key_share.cc
    title: raw.githubusercontent.com/oven-sh/boringssl/fe703e9faa3bfd22b04eb192066856557b7e015c/ssl/ssl_key_share.cc
    published: null
    accessed: '2026-12-03'
    quote: kDefaultSupportedGroupIds[] = { SSL_GROUP_X25519_MLKEM768,
    id: key-exchange-5
scopes:
  - id: tls
    label: Bun BoringSSL TLS
    operation: tls
    plane: data
    applies_when: The documented Bun build using its pinned BoringSSL and default TLS groups.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - key-exchange-4
      - key-exchange-5
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: The pinned BoringSSL revision offers the hybrid group by default on the stock client path.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-4
          - key-exchange-5
      - role: server
        capability: key_exchange
        status: needs-info
        note: Bun serves TLS using BoringSSL. The cited default group table alone does not establish server negotiation under all options.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-4
          - key-exchange-5
    dependency_review:
      key_exchange:
        status: complete
        note: The pinned BoringSSL revision supplies the hybrid group for this build.
        source_refs:
          - key-exchange-1
          - key-exchange-4
          - key-exchange-5
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: boringssl
        target: tool/boringssl
        version_constraint: Pinned BoringSSL revision in the documented Bun build
        applies_when: The documented Bun build using its pinned BoringSSL and default TLS groups.
        feature: Bundled TLS group implementation
        source_refs:
          - key-exchange-1
          - key-exchange-4
          - key-exchange-5
        selection: selected
        evaluation:
          status: met
          note: The bundled revision lists the hybrid group by default.
          bound_version: fe703e9faa3bfd22b04eb192066856557b7e015c
          source_refs:
            - key-exchange-1
            - key-exchange-4
            - key-exchange-5
---

Check the TLS handshake independently of Bun’s WebCrypto methods.
