---
schema_version: 3
description: Node.js is a runtime for running JavaScript outside the browser.
description_source: https://github.com/nodejs/node
latest_known_version: v26.15.1
latest_known_version_source: https://nodejs.org/dist/index.json
latest_known_version_checked: 2026-12-18
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "nodejs"
name: "Node.js"
kind: "runtime"
ecosystem: "runtime"
vendor: "Node.js"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "24.5.0"
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl >= 3.5; the 20.x branch ended on 3.0, 22.20 and 24.5 upgraded, and 26.0 bundled 3.5.5. The corresponding Node.js releases are 22.20.0 and 24.5.0."
  sources:
    - url: "https://nodejs.org/en/blog/release/v22.20.0"
      title: "Node.js — Node.js 22.20.0 (LTS)"
      published: "2025-09-24"
      accessed: "2026-12-03"
      quote: "Node.js now bundles OpenSSL 3.5.2."
    - url: "https://nodejs.org/en/blog/release/v24.5.0"
      title: "Node.js — Node.js 24.5.0 (Current)"
      published: "2025-07-31"
      accessed: "2026-12-03"
      quote: "This release is distributed with OpenSSL 3.5.1"
    - url: "https://raw.githubusercontent.com/nodejs/node/v26.0.0/deps/openssl/openssl/VERSION.dat"
      title: "raw.githubusercontent.com/nodejs/node/v26.0.0/deps/openssl/openssl/VERSION.dat"
      published: null
      accessed: "2026-12-03"
      quote: "MAJOR=3 MINOR=5 PATCH=5"
    - url: "https://raw.githubusercontent.com/nodejs/node/v24.0.0/lib/internal/tls/secure-context.js"
      title: "raw.githubusercontent.com/nodejs/node/v24.0.0/lib/internal/tls/secure-context.js"
      published: null
      accessed: "2026-12-03"
      quote: "DEFAULT_ECDH_CURVE || 'auto'"
    - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares."
    - url: "https://raw.githubusercontent.com/nodejs/node/v20.x/deps/openssl/openssl/VERSION.dat"
      title: "raw.githubusercontent.com/nodejs/node/v20.x/deps/openssl/openssl/VERSION.dat"
      published: null
      accessed: "2026-12-03"
      quote: "MAJOR=3 MINOR=0 PATCH=19"
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "24.6.0"
  algorithm: "ML-DSA"
  note: "Explicit node:crypto key-pair generation arrived after the OpenSSL upgrade."
  sources:
    - url: "https://nodejs.org/api/crypto.html"
      title: "Crypto | Node.js v26.14.0 Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "v24.6.0 Add support for ML-DSA key pairs."
    - url: "https://raw.githubusercontent.com/nodejs/node/v24.6.0/test/parallel/test-crypto-pqc-keygen-ml-dsa.js"
      title: "Node.js 24.6.0 ML-DSA key generation tests"
      published: null
      accessed: "2026-12-28"
      quote: "generateKeyPair(asymmetricKeyType, { publicKeyEncoding }, common.mustSucceed(validate));"
summary: "Check process.versions.openssl for the node:tls and node:https paths."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "nodejs.org"
statements:
  - url: "https://nodejs.org/api/crypto.html"
    title: "Crypto | Node.js v26.14.0 Documentation"
    publisher: "Node.js"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Add support for ML-DSA keys."
  - url: "https://nodejs.org/api/webcrypto.html"
    title: "Node.js Web Crypto API"
    published: null
    accessed: "2026-12-03"
    quote: "ML-KEM algorithms are now supported."
    publisher: "Node.js"
    kind: "documentation"
headline_scope: tls
scope_sources:
  - url: https://nodejs.org/en/blog/release/v22.20.0
    title: Node.js — Node.js 22.20.0 (LTS)
    published: '2025-09-24'
    accessed: '2026-12-03'
    quote: Node.js now bundles OpenSSL 3.5.2.
    id: key-exchange-1
  - url: https://nodejs.org/en/blog/release/v24.5.0
    title: Node.js — Node.js 24.5.0 (Current)
    published: '2025-07-31'
    accessed: '2026-12-03'
    quote: This release is distributed with OpenSSL 3.5.1
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/nodejs/node/v26.0.0/deps/openssl/openssl/VERSION.dat
    title: raw.githubusercontent.com/nodejs/node/v26.0.0/deps/openssl/openssl/VERSION.dat
    published: null
    accessed: '2026-12-03'
    quote: MAJOR=3 MINOR=5 PATCH=5
    id: key-exchange-3
  - url: https://raw.githubusercontent.com/nodejs/node/v24.0.0/lib/internal/tls/secure-context.js
    title: raw.githubusercontent.com/nodejs/node/v24.0.0/lib/internal/tls/secure-context.js
    published: null
    accessed: '2026-12-03'
    quote: DEFAULT_ECDH_CURVE || 'auto'
    id: key-exchange-4
  - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
    title: SSL_CTX_set1_curves - OpenSSL Documentation
    published: null
    accessed: '2026-12-03'
    quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
    id: key-exchange-5
  - url: https://raw.githubusercontent.com/nodejs/node/v20.x/deps/openssl/openssl/VERSION.dat
    title: raw.githubusercontent.com/nodejs/node/v20.x/deps/openssl/openssl/VERSION.dat
    published: null
    accessed: '2026-12-03'
    quote: MAJOR=3 MINOR=0 PATCH=19
    id: key-exchange-6
  - url: https://nodejs.org/api/crypto.html
    title: Crypto | Node.js v26.14.0 Documentation
    published: null
    accessed: '2026-12-03'
    quote: v24.6.0 Add support for ML-DSA key pairs.
    id: signatures-1
scopes:
  - id: tls
    label: Official Node.js 22.20 TLS
    operation: tls
    plane: data
    applies_when: Official Node.js 22.20.0 binaries or builds using the default configuration, with the stock TLS group setting.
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
      - key-exchange-6
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: The Node default uses auto and the bundled OpenSSL 3.5.2 predicts a hybrid key share.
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
        note: The bundled provider supplies the group. The outcome depends on the listener’s group policy and what the peer offers.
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
        note: The bundled OpenSSL 3.5.2 supplies the required TLS group on the stock path.
        source_refs:
          - key-exchange-1
          - key-exchange-4
          - key-exchange-5
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: openssl
        target: tool/openssl
        version_constraint: Bundled OpenSSL 3.5.2
        applies_when: Official Node.js 22.20.0 binaries or builds using the default configuration, with the stock TLS group setting.
        feature: Selected OpenSSL TLS implementation
        source_refs:
          - key-exchange-1
          - key-exchange-4
          - key-exchange-5
        selection: selected
        evaluation:
          status: met
          note: The required TLS feature is supplied by OpenSSL on this path. Check the loaded library and group policy.
          bound_version: 3.5.2 in official Node.js 22.20.0
          source_refs:
            - key-exchange-1
            - key-exchange-4
            - key-exchange-5
  - id: mldsa-api
    label: Node.js crypto ML-DSA API
    operation: signing
    plane: data
    applies_when: Node.js crypto’s explicit ML-DSA API on the releases supporting that key type.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - key-exchange-4
      - key-exchange-5
      - key-exchange-6
      - signatures-1
    claims:
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Explicit node:crypto key-pair generation arrived after the OpenSSL upgrade.
        basis: primary
        since_version: 24.6.0
        algorithm: ML-DSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: tool/openssl
    constraint: Node.js v26.15.0 node:tls with its linked OpenSSL
    basis: declared
    usage: possible
    phase: runtime
    source: https://nodejs.org/download/release/v26.15.0/docs/api/tls.html
---

Check process.versions.openssl for the node:tls and node:https paths.

## Official statements

- [Crypto &#124; Node.js v26.14.0 Documentation](<https://nodejs.org/api/crypto.html>) · read 2026-12-03
- [Node.js Web Crypto API](<https://nodejs.org/api/webcrypto.html>) · read 2026-12-03
