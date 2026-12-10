---
schema_version: 3
description: ChatGPT is OpenAI’s AI assistant.
description_source: https://chatgpt.com/download/
latest_known_version: 26.1201.5006.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9PLM9XGG6VKS%2C9P6K58THS811%2C9NKSQGP7F2NH%2C9NCBCSZSJRSB%2C9NH2GPH4JZS4%2C9NBLGGH5L9XT%2C9WZDNCRFJ2WL%2C9WZDNCRFJ3PV%2C9NP83LWLPZ9K%2C9N9PHDT62W94&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9PLM9XGG6VKS
distributions:
  - platform: windows
    store: microsoft-store
    id: 9PLM9XGG6VKS
    url: https://apps.microsoft.com/detail/9PLM9XGG6VKS?hl=en-US&gl=US
  - platform: macos
    store: direct
    id: chatgpt-macos
    url: https://chatgpt.com/download/
id: chatgpt
name: ChatGPT for desktop
kind: app
ecosystem: desktop-apps
vendor: OpenAI
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: OpenAI and Anthropic announced an accelerated systems migration. ChatGPT native traffic remains unverified.
  sources:
    - id: openai-roadmap
      url: https://openai.com/index/joint-statement-recent-advances-cryptography/
      title: Joint statement on recent advances in cryptography
      published: 2026-12-05
      quote: OpenAI and Anthropic are aggressively bringing forward the migration of our own systems
      accessed: 2026-12-10
    - id: multi-vendor
      url: https://openai.com/index/joint-statement-post-quantum-cryptography/
      title: Joint statement on transition to post-quantum cryptography
      published: 2026-12-02
      quote: We are working to support organizations and governments in implementing this change across the internet.
      accessed: 2026-12-10
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: OpenAI and Anthropic announced an accelerated systems migration.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://chatgpt.com/download/
priority: high
dependencies:
  - target: tool/network-framework
    constraint: Possible outbound TLS in the macOS app when it uses URLSession or Network.framework. Other builds and networking libraries have their own TLS configuration.
    basis: inferred
    usage: possible
    phase: runtime
    source: https://developer.apple.com/tutorials/data/documentation/network.json
  - target: tool/electron
    constraint: Only builds using Electron, for HTTPS requests made by Chromium networking. The packaged Chromium line determines availability.
    basis: inferred
    usage: possible
    phase: runtime
    source: https://www.electronjs.org/docs/latest/why-electron
---

OpenAI and Anthropic announced an accelerated systems migration.
