---
schema_version: 3
description: The go-bip39 package implements BIP39 mnemonic seed handling in Go.
description_source: https://proxy.golang.org/github.com/tyler-smith/go-bip39/@v/v1.1.0.zip
latest_known_version: v1.1.0
latest_known_version_source: https://proxy.golang.org/github.com/tyler-smith/go-bip39/@latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-28
applicability:
  value: not-applicable
  reason_code: symmetric-or-hash-only
  reason: Mnemonic seed handling uses local hashing and key derivation without public-key operations.
aliases: []
registry: go/github.com/tyler-smith/go-bip39
id: github.com/tyler-smith/go-bip39
name: github.com/tyler-smith/go-bip39
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Mnemonic seed handling involves neither key exchange nor digital signatures.
last_verified: 2026-12-28
confidence: primary
dependencies:
  - target: go/golang.org/x/crypto
    constraint: v0.0.0-20200622213623-75b288015ac9
    usage: runtime
    source: https://proxy.golang.org/github.com/tyler-smith/go-bip39/@v/v1.1.0.mod
    basis: declared
    relationship: context
    scope: Only the PBKDF2 package is imported for local key derivation.
---

Mnemonic seed handling involves neither key exchange nor digital signatures.

The [v1.1.0 source archive](https://proxy.golang.org/github.com/tyler-smith/go-bip39/@v/v1.1.0.zip) describes the package as “A golang implementation of the BIP0039 spec for mnemonic seeds”. Wallet operations performed by a separate library are outside this assessment. The module uses [PBKDF2](https://raw.githubusercontent.com/golang/crypto/75b288015ac9/pbkdf2/pbkdf2.go) from golang.org/x/crypto for local key derivation.
