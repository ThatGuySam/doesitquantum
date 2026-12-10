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
dependencies:
  - basis: bundled-observed
    constraint: v1.9.0
    source: https://downloads.claude.ai/releases/darwin/universal/18.57950.2/Claude-a2c398029e0bbd446dd069781ec3fae5d4c37b59.zip
    target: go/github.com/fsnotify/fsnotify
    usage: possible
  - basis: bundled-observed
    constraint: v5.3.2
    source: https://downloads.claude.ai/releases/darwin/universal/18.57950.2/Claude-a2c398029e0bbd446dd069781ec3fae5d4c37b59.zip
    target: go/github.com/go-chi/chi/v5
    usage: possible
  - basis: bundled-observed
    constraint: v1.1.2
    source: https://downloads.claude.ai/releases/darwin/universal/18.57950.2/Claude-a2c398029e0bbd446dd069781ec3fae5d4c37b59.zip
    target: go/github.com/google/btree
    usage: possible
  - basis: bundled-observed
    constraint: v1.2.0
    source: https://downloads.claude.ai/releases/darwin/universal/18.57950.2/Claude-a2c398029e0bbd446dd069781ec3fae5d4c37b59.zip
    target: go/github.com/google/go-querystring
    usage: possible
  - basis: bundled-observed
    constraint: v1.1.73
    source: https://downloads.claude.ai/releases/darwin/universal/18.57950.2/Claude-a2c398029e0bbd446dd069781ec3fae5d4c37b59.zip
    target: go/github.com/miekg/dns
    usage: possible
  - basis: bundled-observed
    constraint: v1.10.2
    source: https://downloads.claude.ai/releases/darwin/universal/18.57950.2/Claude-a2c398029e0bbd446dd069781ec3fae5d4c37b59.zip
    target: go/github.com/sirupsen/logrus
    usage: possible
  - basis: bundled-observed
    constraint: v1.15.0
    source: https://downloads.claude.ai/releases/darwin/universal/18.57950.2/Claude-a2c398029e0bbd446dd069781ec3fae5d4c37b59.zip
    target: go/github.com/spf13/afero
    usage: possible
  - basis: bundled-observed
    constraint: v1.10.0
    source: https://downloads.claude.ai/releases/darwin/universal/18.57950.2/Claude-a2c398029e0bbd446dd069781ec3fae5d4c37b59.zip
    target: go/github.com/spf13/cast
    usage: possible
  - basis: bundled-observed
    constraint: v1.10.2
    source: https://downloads.claude.ai/releases/darwin/universal/18.57950.2/Claude-a2c398029e0bbd446dd069781ec3fae5d4c37b59.zip
    target: go/github.com/spf13/cobra
    usage: possible
  - basis: bundled-observed
    constraint: v1.0.10
    source: https://downloads.claude.ai/releases/darwin/universal/18.57950.2/Claude-a2c398029e0bbd446dd069781ec3fae5d4c37b59.zip
    target: go/github.com/spf13/pflag
    usage: possible
  - basis: bundled-observed
    constraint: v1.21.0
    source: https://downloads.claude.ai/releases/darwin/universal/18.57950.2/Claude-a2c398029e0bbd446dd069781ec3fae5d4c37b59.zip
    target: go/github.com/spf13/viper
    usage: possible
  - basis: bundled-observed
    constraint: v1.6.0
    source: https://downloads.claude.ai/releases/darwin/universal/18.57950.2/Claude-a2c398029e0bbd446dd069781ec3fae5d4c37b59.zip
    target: go/github.com/subosito/gotenv
    usage: possible
  - basis: bundled-observed
    constraint: v0.55.0
    source: https://downloads.claude.ai/releases/darwin/universal/18.57950.2/Claude-a2c398029e0bbd446dd069781ec3fae5d4c37b59.zip
    target: go/golang.org/x/crypto
    usage: possible
  - basis: bundled-observed
    constraint: v0.0.0-20231110203233-9a3e6036ecaa
    source: https://downloads.claude.ai/releases/darwin/universal/18.57950.2/Claude-a2c398029e0bbd446dd069781ec3fae5d4c37b59.zip
    target: go/golang.org/x/exp
    usage: possible
  - basis: bundled-observed
    constraint: "*"
    source: https://downloads.claude.ai/releases/darwin/universal/18.57950.2/Claude-a2c398029e0bbd446dd069781ec3fae5d4c37b59.zip
    target: go/golang.org/x/net
    usage: possible
  - basis: bundled-observed
    constraint: v0.37.0
    source: https://downloads.claude.ai/releases/darwin/universal/18.57950.2/Claude-a2c398029e0bbd446dd069781ec3fae5d4c37b59.zip
    target: go/golang.org/x/oauth2
    usage: possible
  - basis: bundled-observed
    constraint: v0.23.0
    source: https://downloads.claude.ai/releases/darwin/universal/18.57950.2/Claude-a2c398029e0bbd446dd069781ec3fae5d4c37b59.zip
    target: go/golang.org/x/sync
    usage: possible
  - basis: bundled-observed
    constraint: "*"
    source: https://downloads.claude.ai/releases/darwin/universal/18.57950.2/Claude-a2c398029e0bbd446dd069781ec3fae5d4c37b59.zip
    target: go/golang.org/x/sys
    usage: possible
  - basis: bundled-observed
    constraint: v0.42.0
    source: https://downloads.claude.ai/releases/darwin/universal/18.57950.2/Claude-a2c398029e0bbd446dd069781ec3fae5d4c37b59.zip
    target: go/golang.org/x/text
    usage: possible
  - basis: bundled-observed
    constraint: "*"
    source: https://downloads.claude.ai/releases/darwin/universal/18.57950.2/Claude-a2c398029e0bbd446dd069781ec3fae5d4c37b59.zip
    target: go/golang.org/x/time
    usage: possible
  - basis: bundled-observed
    constraint: 24.23.0
    source: https://downloads.claude.ai/releases/darwin/universal/18.57950.2/Claude-a2c398029e0bbd446dd069781ec3fae5d4c37b59.zip
    target: runtime/nodejs
    usage: possible
  - basis: bundled-observed
    constraint: "*"
    source: https://downloads.claude.ai/releases/darwin/universal/18.57950.2/Claude-a2c398029e0bbd446dd069781ec3fae5d4c37b59.zip
    target: tool/boringssl
    usage: possible
---

Claude’s desktop app is available on Windows and macOS, with a beta for Ubuntu and Debian.

Anthropic and OpenAI announced an accelerated migration for their systems. The desktop app’s effective TLS key exchange remains unverified.
