---
schema_version: 3
description: The multi-region presigner uses the optional AWS CRT signer for an all-region SigV4a request.
description_source: https://registry.npmjs.org/@aws-sdk/signature-v4-multi-region/-/signature-v4-multi-region-3.996.53.tgz
latest_known_version: 3.996.53
latest_known_version_source: https://registry.npmjs.org/@aws-sdk%2Fsignature-v4-multi-region/3.996.53
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: The multi-region presigner uses the optional AWS CRT signer for an all-region SigV4a request.
aliases: []
registry: npm/@aws-sdk/signature-v4-multi-region
id: "@aws-sdk/signature-v4-multi-region"
name: AWS SDK multi-region request signer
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
    - url: https://registry.npmjs.org/@aws-sdk/signature-v4-multi-region/-/signature-v4-multi-region-3.996.53.tgz
      title: AWS SDK multi-region signer 3.996.53 published implementation
      published: null
      accessed: 2026-12-10
      quote: presign with signingRegion '*' is only supported when using the CRT dependency @aws-sdk/signature-v4-crt.
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The multi-region presigner uses the optional AWS CRT signer for an all-region SigV4a request.
  sources:
    - url: https://registry.npmjs.org/@aws-sdk/signature-v4-multi-region/-/signature-v4-multi-region-3.996.53.tgz
      title: AWS SDK multi-region signer 3.996.53 published implementation
      published: null
      accessed: 2026-12-10
      quote: presign with signingRegion '*' is only supported when using the CRT dependency @aws-sdk/signature-v4-crt.
summary: The multi-region presigner uses the optional AWS CRT signer for an all-region SigV4a request.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://registry.npmjs.org/@aws-sdk/signature-v4-multi-region/-/signature-v4-multi-region-3.996.53.tgz
dependencies:
  - target: npm/@aws-sdk/signature-v4-crt
    constraint: When explicitly installed and registered for presign with signingRegion set to *
    usage: possible
    phase: runtime
    source: https://registry.npmjs.org/@aws-sdk/signature-v4-multi-region/-/signature-v4-multi-region-3.996.53.tgz
  - target: npm/@aws-sdk/types
    constraint: ^3.975.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fsignature-v4-multi-region/3.996.53
    basis: declared
  - target: npm/@smithy/signature-v4
    constraint: ^5.7.6
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fsignature-v4-multi-region/3.996.53
    basis: declared
  - target: npm/@smithy/types
    constraint: ^4.21.0
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fsignature-v4-multi-region/3.996.53
    basis: declared
  - target: npm/tslib
    constraint: ^2.6.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fsignature-v4-multi-region/3.996.53
    basis: declared
---

The multi-region presigner uses the optional AWS CRT signer for an all-region SigV4a request.
