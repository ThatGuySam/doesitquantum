---
schema_version: 3
description: Wagmi provides React hooks and TypeScript actions for Ethereum applications.
description_source: https://github.com/wevm/wagmi
latest_known_version: 3.7.12
latest_known_version_source: https://registry.npmjs.org/wagmi/latest
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: wagmi
name: wagmi
kind: package
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  algorithm: null
  note: Connector and transport selection determine external key establishment.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/wevm/wagmi/wagmi@3.7.12/packages/core/src/actions/signMessage.ts
      title: signMessage.ts
      published: null
      accessed: 2026-12-10
      quote: client = await getConnectorClient(config, { account, connector })
signatures:
  status: unknown
  algorithm: null
  note: Wagmi delegates transaction signing to viem and a configured account or connected wallet. The wallet determines the effective signature algorithm.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/wevm/wagmi/wagmi@3.7.12/packages/core/src/actions/signTransaction.ts
      title: signTransaction.ts
      published: null
      accessed: 2026-12-10
      quote: import { signTransaction as viem_signTransaction } from 'viem/actions'
summary: Wagmi delegates transaction signing to viem and a configured account or connected wallet. The wallet determines the effective signature algorithm. Connector and transport selection determine external key establishment.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://github.com/wevm/wagmi
---

Wagmi delegates transaction signing to viem and a configured account or connected wallet. The wallet determines the effective signature algorithm. Connector and transport selection determine external key establishment.

[Source repository](https://github.com/wevm/wagmi) · [License](https://raw.githubusercontent.com/wevm/wagmi/wagmi@3.7.12/LICENSE) (MIT) · [Release 3.7.12](https://registry.npmjs.org/wagmi/latest)
