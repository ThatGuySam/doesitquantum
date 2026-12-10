---
schema_version: 3
description: Perplexity provides AI-assisted search and research.
description_source: https://www.perplexity.ai/personal-computer-setup
latest_known_version: 2026.12.2726.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9P9XG917PWCJ%2C9N74NHXCH1N6%2C9N8CJ4W95TBZ%2C9MVZQVXJBQ9V%2C9NBLGGH4R2R6%2C9P8JQ0JJSTLL%2C9NQXVPNH8400%2C9N95Q1ZZPMH4%2C9PC3H3V7Q9CH%2C9NBLGGH30XJ3&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9P9XG917PWCJ
distributions:
  - platform: windows
    store: microsoft-store
    id: 9P9XG917PWCJ
    url: https://apps.microsoft.com/detail/9P9XG917PWCJ?hl=en-US&gl=US
  - platform: macos
    store: direct
    id: perplexity-macos
    url: https://www.perplexity.ai/personal-computer-setup
  - platform: linux
    store: direct
    id: perplexity
    url: https://www.perplexity.ai/en-GB/hub/products/portable-computer
id: perplexity
name: Perplexity for desktop
kind: app
ecosystem: desktop-apps
vendor: Perplexity AI
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Perplexity offers desktop apps for Windows and macOS and Portable Computer for supported Linux systems.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://www.perplexity.ai/personal-computer-setup
priority: high
dependencies:
  - target: tool/network-framework
    constraint: Possible outbound TLS in the macOS app when it uses URLSession or Network.framework. Other builds and networking libraries have their own TLS configuration.
    basis: inferred
    usage: possible
    phase: runtime
    source: https://developer.apple.com/tutorials/data/documentation/network.json
---

Perplexity offers desktop apps for Windows and macOS and Portable Computer for supported Linux systems.
