---
schema_version: 1
id: "nodejs"
name: "Node.js"
kind: "runtime"
ecosystem: "runtime"
vendor: "Node.js"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "22.20.0 / 24.5.0"
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl >= 3.5; the 20.x branch ended on 3.0, 22.20 and 24.5 upgraded, and 26.0 bundled 3.5.5."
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
  since_version: "24.6.0"
  algorithm: "ML-DSA"
  note: "Explicit node:crypto key-pair generation arrived after the OpenSSL upgrade."
  sources:
    - url: "https://nodejs.org/api/crypto.html"
      title: "Crypto | Node.js v26.14.0 Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "v24.6.0 Add support for ML-DSA key pairs."
summary: "Check process.versions.openssl for the node:tls and node:https paths."
last_verified: "2026-12-03"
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
---

Check process.versions.openssl for the node:tls and node:https paths.

## Official statements

- [Crypto &#124; Node.js v26.14.0 Documentation](<https://nodejs.org/api/crypto.html>) · read 2026-12-03
- [Node.js Web Crypto API](<https://nodejs.org/api/webcrypto.html>) · read 2026-12-03
