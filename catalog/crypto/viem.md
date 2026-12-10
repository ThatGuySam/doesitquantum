---
schema_version: 3
description: viem is a TypeScript library for Ethereum RPC, wallets, and accounts.
description_source: https://github.com/wevm/viem
latest_known_version: viem@2.58.10
latest_known_version_source: https://github.com/wevm/viem/releases/tag/viem%402.58.10
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: viem
name: viem
kind: package
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: unknown
  algorithm: null
  note: Built-in HTTP transport delegates to fetch. The underlying runtime and RPC peer determine TLS key negotiation.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/wevm/viem/viem@2.58.10/src/clients/transports/http.ts
      title: http.ts
      published: null
      accessed: 2026-12-10
      quote: Request configuration to pass to `fetch`.
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: The reviewed native private-key account signer uses secp256k1. External wallet accounts have independent policies.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/wevm/viem/viem@2.58.10/src/accounts/utils/sign.ts
      title: sign.ts
      published: null
      accessed: 2026-12-10
      quote: const { r, s, recovery } = secp256k1.sign(
summary: The reviewed native private-key account signer uses secp256k1. External wallet accounts have independent policies. Built-in HTTP transport delegates to fetch. The underlying runtime and RPC peer determine TLS key negotiation.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/wevm/viem
---

The reviewed native private-key account signer uses secp256k1. External wallet accounts have independent policies. Built-in HTTP transport delegates to fetch. The underlying runtime and RPC peer determine TLS key negotiation.

[Source repository](https://github.com/wevm/viem) · [License](https://raw.githubusercontent.com/wevm/viem/viem@2.58.10/src/LICENSE) (MIT) · [Release viem@2.58.10](https://github.com/wevm/viem/releases/tag/viem%402.58.10)
