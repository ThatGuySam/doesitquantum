---
schema_version: 3
description: The SDK loader supplies the aws-crt package for native AWS Common Runtime signing.
description_source: https://registry.npmjs.org/%40aws-sdk%2Fcrt-loader/3.972.95
latest_known_version: 3.972.97
latest_known_version_source: https://registry.npmjs.org/%40aws-sdk%2Fcrt-loader/latest
latest_known_version_checked: 2026-12-30
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: The SDK loader supplies the aws-crt package for native AWS Common Runtime signing.
aliases: []
registry: npm/@aws-sdk/crt-loader
id: "@aws-sdk/crt-loader"
name: AWS SDK Common Runtime loader
kind: package
ecosystem: npm
vendor: AWS
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: This trace covers a signing operation.
  sources:
    - url: https://registry.npmjs.org/%40aws-sdk%2Fcrt-loader/3.972.95
      title: AWS SDK CRT loader npm dependencies
      published: null
      accessed: 2026-12-19
      quote: '"aws-crt":"^1.31.0"'
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The SDK loader supplies the aws-crt package for native AWS Common Runtime signing.
  sources:
    - url: https://registry.npmjs.org/%40aws-sdk%2Fcrt-loader/3.972.95
      title: AWS SDK CRT loader npm dependencies
      published: null
      accessed: 2026-12-19
      quote: '"aws-crt":"^1.31.0"'
    - url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages-internal/crt-loader/src/index.ts
      title: "AWS SDK for JavaScript CRT loader 3.972.95 exports"
      published: null
      accessed: 2026-12-28
      quote: "export * from \"aws-crt\";"
summary: The SDK loader supplies the aws-crt package for native AWS Common Runtime signing.
last_verified: 2026-12-28
confidence: primary
upstream_url: https://registry.npmjs.org/%40aws-sdk%2Fcrt-loader/3.972.95
dependencies:
  - target: npm/@aws-sdk/core
    constraint: ^3.982.4
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fcrt-loader/3.972.97
    basis: declared
  - target: npm/aws-crt
    constraint: ^1.31.0
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fcrt-loader/3.972.97
    basis: declared
  - target: npm/tslib
    constraint: ^2.6.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fcrt-loader/3.972.97
    basis: declared
---

The SDK loader supplies the aws-crt package for native AWS Common Runtime signing.
