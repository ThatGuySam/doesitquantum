---
schema_version: 3
description: OpenZeppelin Contracts provides Solidity libraries for common smart contract operations.
description_source: https://github.com/OpenZeppelin/openzeppelin-contracts
latest_known_version: v5.7.0
latest_known_version_source: https://github.com/OpenZeppelin/openzeppelin-contracts/releases/tag/v5.7.0
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: openzep-contracts
name: OpenZeppelin Contracts
kind: package
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-applicable
  algorithm: null
  note: The reviewed smart contracts execute on the host chain and have no peer key-establishment protocol.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/OpenZeppelin/openzeppelin-contracts/v5.7.0/README.md
      title: README.md
      published: null
      accessed: 2026-12-10
      quote: smart contract
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA, P-256 ECDSA, RSA PKCS#1 v1.5
  note: The named verification helpers use classical schemes. SignatureChecker also delegates to ERC-1271 contract signers.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/OpenZeppelin/openzeppelin-contracts/v5.7.0/contracts/utils/cryptography/SignatureChecker.sol
      title: SignatureChecker.sol
      published: null
      accessed: 2026-12-10
      quote: ECDSA signatures from externally owned accounts (EOAs)
    - url: https://raw.githubusercontent.com/OpenZeppelin/openzeppelin-contracts/v5.7.0/contracts/utils/cryptography/P256.sol
      title: P256.sol
      published: null
      accessed: 2026-12-10
      quote: Implementation of secp256r1 verification and recovery functions.
    - url: https://raw.githubusercontent.com/OpenZeppelin/openzeppelin-contracts/v5.7.0/contracts/utils/cryptography/RSA.sol
      title: RSA.sol
      published: null
      accessed: 2026-12-10
      quote: RSA PKCS#1 v1.5 signature verification implementation
summary: The named verification helpers use classical schemes. SignatureChecker also delegates to ERC-1271 contract signers.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/OpenZeppelin/openzeppelin-contracts
---

The named verification helpers use classical schemes. SignatureChecker also delegates to ERC-1271 contract signers.

[Source repository](https://github.com/OpenZeppelin/openzeppelin-contracts) · [License](https://raw.githubusercontent.com/OpenZeppelin/openzeppelin-contracts/v5.7.0/LICENSE) (MIT) · [Release v5.7.0](https://github.com/OpenZeppelin/openzeppelin-contracts/releases/tag/v5.7.0)
