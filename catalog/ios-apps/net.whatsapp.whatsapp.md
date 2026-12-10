---
schema_version: 3
description: WhatsApp is a social networking app from WhatsApp Inc.
description_source: https://itunes.apple.com/lookup?id=6753807741,6760173601,6741796873,6448311069,632064380,686449807,6767364919,6473753684,1223471316,6477489729,6754134922,6760536822,983156458,284815942,1500855883,6446901002,422689480,310633997,835599320,1488269261,1641486558,535886823,1113153706,6768240254,407558537,585027354,338137227,333903271,1089294040,1605170923,518684914,297606951,389801252,1632713844,932493382,324684580,932002377,382952264,284882215,1064216828,544007664,719972451,309735670,283646709,1673567402,546505307,368677368,1494523953,711923939,507874739,6670324846,6472232952,922103212,1111876388,351727428,429047995,842842640,297430070,6738967378,6762023973,388497605,1662982304,1370293473,951937596,488818252,6596771144,545519333,1115120118,985746746,897446215,6751921248,447188370,384830320,336377331,530168168,282614216,444553167,1058959277,1451754591,500003565,314855255,477128284,1483998235,298867247,570060128,586447913,836215269,962194608,497387361,6670251421,1558240027,535509415,6449206831,1017492454,842849113,1043837948,967040652,1510944943,6745274862,436672029&country=us
latest_known_version: 26.48.74
latest_known_version_source: https://itunes.apple.com/lookup?id=6753807741,6760173601,6741796873,6448311069,632064380,686449807,6767364919,6473753684,1223471316,6477489729,6754134922,6760536822,983156458,284815942,1500855883,6446901002,422689480,310633997,835599320,1488269261,1641486558,535886823,1113153706,6768240254,407558537,585027354,338137227,333903271,1089294040,1605170923,518684914,297606951,389801252,1632713844,932493382,324684580,932002377,382952264,284882215,1064216828,544007664,719972451,309735670,283646709,1673567402,546505307,368677368,1494523953,711923939,507874739,6670324846,6472232952,922103212,1111876388,351727428,429047995,842842640,297430070,6738967378,6762023973,388497605,1662982304,1370293473,951937596,488818252,6596771144,545519333,1115120118,985746746,897446215,6751921248,447188370,384830320,336377331,530168168,282614216,444553167,1058959277,1451754591,500003565,314855255,477128284,1483998235,298867247,570060128,586447913,836215269,962194608,497387361,6670251421,1558240027,535509415,6449206831,1017492454,842849113,1043837948,967040652,1510944943,6745274862,436672029&country=us
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: app-store/310633997
distributions:
  - platform: ios
    store: app-store
    id: "310633997"
    url: https://apps.apple.com/us/app/whatsapp/id310633997
id: net.whatsapp.whatsapp
name: WhatsApp (iOS)
kind: app
ecosystem: ios-apps
vendor: WhatsApp Inc.
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-pq
  since_version: null
  algorithm: Curve25519 ECDH
  note: WhatsApp’s October 2026 specification uses Curve25519 for chat session setup and the long-running client-to-chat-server Noise channel.
  sources:
    - id: whatsapp-key
      url: https://www.whatsapp.com/security/WhatsApp-Security-Whitepaper.pdf
      title: WhatsApp Encryption Overview v10, pp. 13–14
      published: 2026-10-30
      quote: an ephemeral Curve25519 key pair
      accessed: 2026-12-10
    - id: whatsapp-noise
      url: https://www.whatsapp.com/security/WhatsApp-Security-Whitepaper.pdf
      title: WhatsApp Encryption Overview v10, p. 35
      published: 2026-10-30
      quote: using Noise Pipes with Curve25519, AES-GCM, and SHA256
      accessed: 2026-12-10
signatures:
  status: not-pq
  since_version: null
  algorithm: Curve25519
  note: WhatsApp documents classical Curve25519 signatures for linking companion devices.
  sources:
    - id: whatsapp-sign
      url: https://www.whatsapp.com/security/WhatsApp-Security-Whitepaper.pdf
      title: WhatsApp Encryption Overview v10, p. 5
      published: 2026-10-30
      quote: A Curve25519 signature
      accessed: 2026-12-10
summary: WhatsApp’s October 2026 specification uses Curve25519 for chat session setup and the long-running client-to-chat-server Noise channel.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://apps.apple.com/us/app/whatsapp/id310633997
dependencies:
  - target: tool/network-framework
    constraint: system
    usage: possible
    basis: inferred
    source: https://support.apple.com/en-us/122756
priority: high
statements:
  - url: https://www.whatsapp.com/security/WhatsApp-Security-Whitepaper.pdf
    title: WhatsApp Encryption Overview v10, pp. 13–14
    published: 2026-10-30
    quote: an ephemeral Curve25519 key pair
    accessed: 2026-12-10
    kind: documentation
    publisher: WhatsApp
statement_hosts:
  - www.whatsapp.com
---

WhatsApp’s October 2026 specification uses Curve25519 for chat session setup and the long-running client-to-chat-server Noise channel.

## Official statements

- [WhatsApp Encryption Overview v10, pp. 13–14](<https://www.whatsapp.com/security/WhatsApp-Security-Whitepaper.pdf>) · 2026-10-30
