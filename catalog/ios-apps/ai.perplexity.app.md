---
schema_version: 3
description: Perplexity provides AI-assisted search and research.
description_source: https://www.perplexity.ai/mobile
latest_known_version: 26.48.0
latest_known_version_source: https://itunes.apple.com/lookup?id=1668000334,1205990992,1096918571,1137397744,1511601750,363590051,382775642&country=us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The publisher confirms the product and its use, and post-quantum capabilities are unverified.
aliases: []
registry: app-store/1668000334
distributions:
  - platform: ios
    store: app-store
    id: "1668000334"
    url: https://apps.apple.com/us/app/perplexity-ai-agent-search/id1668000334?uo=4
id: ai.perplexity.app
name: Perplexity for iOS
kind: app
priority: high
ecosystem: ios-apps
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
summary: Perplexity provides AI-assisted search and research.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://www.perplexity.ai/mobile
dependencies:
  - target: tool/network-framework
    constraint: Possible outbound TLS through iOS URLSession or Network.framework. The installed OS and active transport configuration determine the TLS offer.
    basis: inferred
    usage: possible
    phase: runtime
    source: https://developer.apple.com/tutorials/data/documentation/network.json
---

Perplexity provides AI-assisted search and research.
