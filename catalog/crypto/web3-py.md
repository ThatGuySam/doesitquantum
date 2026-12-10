---
schema_version: 3
description: web3.py is a Python library for interacting with Ethereum nodes and accounts.
description_source: https://github.com/ApeWorX/web3.py
latest_known_version: v8.0.0
latest_known_version_source: https://github.com/ApeWorX/web3.py/releases/tag/v8.0.0
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: web3-py
name: web3.py
kind: package
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: unknown
  algorithm: null
  note: HTTP, WebSocket, and IPC providers use different connection stacks. Provider and runtime settings determine TLS key exchange.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/ApeWorX/web3.py/v8.0.0/web3/providers/rpc/rpc.py
      title: rpc.py
      published: null
      accessed: 2026-12-10
      quote: class HTTPProvider(JSONBaseProvider)
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA via eth-account
  note: The local-account signing middleware delegates standard Ethereum transaction signing to eth-account.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/ApeWorX/web3.py/v8.0.0/web3/middleware/signing.py
      title: signing.py
      published: null
      accessed: 2026-12-10
      quote: account.sign_transaction(filled_transaction).raw_transaction
    - url: https://raw.githubusercontent.com/ethereum/go-ethereum/v1.17.11/core/types/transaction_signing.go
      title: transaction_signing.go
      published: null
      accessed: 2026-12-10
      quote: using secp256k1
summary: The local-account signing middleware delegates standard Ethereum transaction signing to eth-account. HTTP, WebSocket, and IPC providers use different connection stacks. Provider and runtime settings determine TLS key exchange.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/ApeWorX/web3.py
---

The local-account signing middleware delegates standard Ethereum transaction signing to eth-account. HTTP, WebSocket, and IPC providers use different connection stacks. Provider and runtime settings determine TLS key exchange.

[Source repository](https://github.com/ApeWorX/web3.py) · [License](https://raw.githubusercontent.com/ApeWorX/web3.py/v8.0.0/LICENSE) (MIT) · [Release v8.0.0](https://github.com/ApeWorX/web3.py/releases/tag/v8.0.0)
