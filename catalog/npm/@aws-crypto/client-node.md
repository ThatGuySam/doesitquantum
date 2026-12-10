---
schema_version: 3
description: The *client-node* module includes all of the modules you need to use the AWS Encryption SDK for JavaScript with Node.js.
description_source: https://registry.npmjs.org/@aws-crypto%2Fclient-node/latest
latest_known_version: 5.0.2
latest_known_version_source: https://registry.npmjs.org/@aws-crypto%2Fclient-node/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: npm/@aws-crypto/client-node
id: "@aws-crypto/client-node"
name: "@aws-crypto/client-node"
kind: "package"
ecosystem: "npm"
vendor: "aws"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: "RSA key wrapping"
  note: "The Node.js SDK's documented public-key key-wrapping path is Raw RSA. AWS KMS symmetric keyrings use a separate symmetric wrapping path."
  sources:
    - url: "https://docs.aws.amazon.com/encryption-sdk/latest/developer-guide/use-raw-rsa-keyring.html"
      title: "AWS Encryption SDK Raw RSA keyrings"
      published: null
      accessed: "2026-12-03"
      quote: "The Raw RSA keyring performs asymmetric encryption and decryption of data keys in local memory with an RSA public and private keys that you provide."
    - url: "https://docs.aws.amazon.com/encryption-sdk/latest/developer-guide/use-kms-keyring.html"
      title: "AWS Encryption SDK KMS keyrings"
      published: null
      accessed: "2026-12-03"
      quote: "support AWS KMS keyrings that use symmetric encryption KMS keys."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The built-in signed message suites use ECDSA."
  sources:
    - url: "https://docs.aws.amazon.com/encryption-sdk/latest/developer-guide/algorithms-reference.html"
      title: "docs.aws.amazon.com · algorithms-reference.html"
      published: null
      accessed: "2026-12-03"
      quote: "ECDSA"
summary: "The built-in signed message suites use ECDSA. Check the configured keyring separately."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: file-encryption
scope_sources:
  - url: https://docs.aws.amazon.com/encryption-sdk/latest/developer-guide/use-raw-rsa-keyring.html
    title: AWS Encryption SDK Raw RSA keyrings
    published: null
    accessed: '2026-12-03'
    quote: The Raw RSA keyring performs asymmetric encryption and decryption of data keys in local memory with an RSA public and private keys that you provide.
    id: key-exchange-1
  - url: https://docs.aws.amazon.com/encryption-sdk/latest/developer-guide/use-kms-keyring.html
    title: AWS Encryption SDK KMS keyrings
    published: null
    accessed: '2026-12-03'
    quote: support AWS KMS keyrings that use symmetric encryption KMS keys.
    id: key-exchange-2
  - url: https://docs.aws.amazon.com/encryption-sdk/latest/developer-guide/algorithms-reference.html
    title: docs.aws.amazon.com · algorithms-reference.html
    published: null
    accessed: '2026-12-03'
    quote: ECDSA
    id: signatures-1
scopes:
  - id: file-encryption
    label: AWS Encryption SDK envelope encryption
    operation: file-encryption
    plane: at-rest
    applies_when: The default Node Encryption SDK suites for wrapping a data key and signing an encrypted message.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: The Node.js SDK's documented public-key key-wrapping path is Raw RSA. AWS KMS symmetric keyrings use a separate symmetric wrapping path.
        basis: primary
        since_version: null
        algorithm: RSA key wrapping
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: local
        capability: signatures
        status: not-pq
        note: The built-in signed message suites use ECDSA.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: npm/@aws-crypto/branch-keystore-node
    constraint: ^5.0.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-crypto%2Fclient-node/5.0.2
    basis: declared
  - target: npm/@aws-crypto/caching-materials-manager-node
    constraint: ^5.0.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-crypto%2Fclient-node/5.0.2
    basis: declared
  - target: npm/@aws-crypto/decrypt-node
    constraint: ^5.0.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-crypto%2Fclient-node/5.0.2
    basis: declared
  - target: npm/@aws-crypto/encrypt-node
    constraint: ^5.0.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-crypto%2Fclient-node/5.0.2
    basis: declared
  - target: npm/@aws-crypto/kms-keyring
    constraint: ^5.0.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-crypto%2Fclient-node/5.0.2
    basis: declared
  - target: npm/@aws-crypto/kms-keyring-node
    constraint: ^5.0.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-crypto%2Fclient-node/5.0.2
    basis: declared
  - target: npm/@aws-crypto/material-management-node
    constraint: ^5.0.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-crypto%2Fclient-node/5.0.2
    basis: declared
  - target: npm/@aws-crypto/raw-aes-keyring-node
    constraint: ^5.0.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-crypto%2Fclient-node/5.0.2
    basis: declared
  - target: npm/@aws-crypto/raw-rsa-keyring-node
    constraint: ^5.0.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-crypto%2Fclient-node/5.0.2
    basis: declared
  - target: npm/tslib
    constraint: ^2.2.0
    usage: runtime
    source: https://registry.npmjs.org/%40aws-crypto%2Fclient-node/5.0.2
    basis: declared
---

The built-in signed message suites use ECDSA. Check the configured keyring separately.
