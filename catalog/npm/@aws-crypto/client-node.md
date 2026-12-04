---
schema_version: 1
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
---

The built-in signed message suites use ECDSA. Check the configured keyring separately.
