---
schema_version: 3
description: "Telegram Desktop brings Telegram messaging to Windows."
description_source: https://raw.githubusercontent.com/telegramdesktop/tdesktop/ee5819bf3913f9e61cb4135c07bb37f58798711e/README.md
latest_known_version: 7.4.7.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9N1F85V9T8BN%2C9NSGM705MQWC%2C9N97ZCKPD60Q%2C9WZDNCRFJ4MV%2C9PF9RTKMMQ69%2C9NSWT3NTD9L1%2C9NZTWSQNTD0S%2C9NT1R1C2HH7J%2C9P3CP9G025RM%2C9PMK584KQVC2&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9NZTWSQNTD0S
distributions:
  - platform: windows
    store: microsoft-store
    id: 9NZTWSQNTD0S
    url: https://apps.microsoft.com/detail/9NZTWSQNTD0S?hl=en-US&gl=US
  - platform: macos
    store: mac-app-store
    id: "946399090"
    url: https://apps.apple.com/us/app/telegram-lite/id946399090?mt=12
  - platform: linux
    store: flathub
    id: org.telegram.desktop
    url: https://flathub.org/en/apps/org.telegram.desktop
id: telegram-desktop
name: Telegram Desktop
kind: app
ecosystem: desktop-apps
vendor: Telegram Messenger LLP
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-pq
  since_version: null
  algorithm: Finite-field Diffie–Hellman
  note: Telegram documents classical Diffie–Hellman for MTProto client-to-server authorization.
  sources:
    - id: telegram-auth
      url: https://core.telegram.org/mtproto/auth_key
      title: MTProto Creating an Authorization Key
      published: null
      quote: This starts a round of Diffie-Hellman key exchanges.
      accessed: 2026-12-10
    - id: telegram-builds
      url: https://telegram.org/apps
      title: Telegram Applications
      published: null
      quote: Unigram, a client optimized for Windows
      accessed: 2026-12-10
  platform_evidence:
    - platform: linux
      status: not-pq
      note: Telegram documents classical Diffie–Hellman for MTProto client-to-server authorization.
      source_refs:
        - telegram-auth
    - platform: macos
      status: not-pq
      note: Telegram documents classical Diffie–Hellman for MTProto client-to-server authorization.
      source_refs:
        - telegram-auth
    - platform: windows
      status: not-pq
      note: Telegram documents classical Diffie–Hellman for MTProto client-to-server authorization.
      source_refs:
        - telegram-auth
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Telegram documents classical Diffie–Hellman for MTProto client-to-server authorization.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://apps.microsoft.com/detail/9NZTWSQNTD0S?hl=en-US&gl=US
priority: high
statements:
  - url: https://core.telegram.org/mtproto/auth_key
    title: MTProto Creating an Authorization Key
    published: null
    quote: This starts a round of Diffie-Hellman key exchanges.
    accessed: 2026-12-10
    kind: documentation
    publisher: Telegram
statement_hosts:
  - core.telegram.org
---

The Telegram Desktop repository and official download page connect one source tree to Windows, Telegram Lite for Mac and Linux. Telegram for macOS and Unigram are distinct products.

## Official statements

- [MTProto Creating an Authorization Key](<https://core.telegram.org/mtproto/auth_key>) · read 2026-12-10
