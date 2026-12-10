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
scope_sources:
  - id: trace-provider-1
    url: https://wagmi.sh/
    title: Wagmi configured account signer
    published: null
    accessed: 2026-12-10
    quote: Built on Viem
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: wallet
    plane: data
    applies_when: Wagmi delegates transaction signing to viem and a configured account or connected wallet. The wallet determines the effective signature algorithm. Connector and transport selection determine external key establishment.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Connector and transport selection determine external key establishment.
        source_refs: []
      - role: client
        capability: signatures
        status: unknown
        note: Wagmi delegates transaction signing to viem and a configured account or connected wallet. The wallet determines the effective signature algorithm.
        source_refs: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: Wagmi configured account signer
    operation: wallet
    plane: data
    applies_when: Wagmi transaction signing when the connected account selects Viem’s reviewed native private-key signer.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: signatures
        group: transport
        target: crypto/viem
        version_constraint: Installed Viem and the selected local account
        applies_when: Wagmi transaction signing when the connected account selects Viem’s reviewed native private-key signer.
        feature: Wagmi configured account signer
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

Wagmi delegates transaction signing to viem and a configured account or connected wallet. The wallet determines the effective signature algorithm. Connector and transport selection determine external key establishment.

[Source repository](https://github.com/wevm/wagmi) · [License](https://raw.githubusercontent.com/wevm/wagmi/wagmi@3.7.12/LICENSE) (MIT) · [Release 3.7.12](https://registry.npmjs.org/wagmi/latest)
