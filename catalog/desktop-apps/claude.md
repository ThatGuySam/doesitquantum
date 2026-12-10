---
schema_version: 3
description: Claude is Anthropic’s AI assistant.
description_source: https://claude.com/download
latest_known_version: 18.57950.2.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9PLM9XGG6VKS%2C9P6K58THS811%2C9NKSQGP7F2NH%2C9NCBCSZSJRSB%2C9NH2GPH4JZS4%2C9NBLGGH5L9XT%2C9WZDNCRFJ2WL%2C9WZDNCRFJ3PV%2C9NP83LWLPZ9K%2C9N9PHDT62W94&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9P6K58THS811
distributions:
  - platform: windows
    store: microsoft-store
    id: 9P6K58THS811
    url: https://apps.microsoft.com/detail/9P6K58THS811?hl=en-US&gl=US
  - platform: macos
    store: direct
    id: claude-macos
    url: https://claude.com/download
  - platform: linux
    store: direct
    id: claude-desktop
    url: https://support.claude.com/en/articles/10065433-install-claude-desktop
id: claude
name: Claude
kind: app
ecosystem: desktop-apps
vendor: Anthropic, PBC
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: Anthropic and OpenAI announced an accelerated systems migration. Claude native traffic remains unverified.
  sources:
    - id: anthropic-roadmap
      url: https://www.anthropic.com/news/joint-statement-cryptography
      title: Joint statement on recent advances in cryptography
      published: 2026-12-05
      quote: Anthropic and OpenAI are aggressively bringing forward the migration of our own systems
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
summary: Claude’s desktop app is available on Windows and macOS, with a beta for Ubuntu and Debian.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://claude.com/download
priority: high
---

Claude’s desktop app is available on Windows and macOS, with a beta for Ubuntu and Debian.

Anthropic and OpenAI announced an accelerated migration for their systems. The desktop app’s effective TLS key exchange remains unverified.
