---
schema_version: 1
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
last_verified: "2026-12-03"
confidence: "primary"
---

Check the TLS handshake independently of Bun’s WebCrypto methods.
