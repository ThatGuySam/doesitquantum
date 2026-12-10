---
schema_version: 3
description: Zoom Workplace is a business app from Zoom Communications, Inc.
description_source: https://itunes.apple.com/lookup?id=6753807741,6760173601,6741796873,6448311069,632064380,686449807,6767364919,6473753684,1223471316,6477489729,6754134922,6760536822,983156458,284815942,1500855883,6446901002,422689480,310633997,835599320,1488269261,1641486558,535886823,1113153706,6768240254,407558537,585027354,338137227,333903271,1089294040,1605170923,518684914,297606951,389801252,1632713844,932493382,324684580,932002377,382952264,284882215,1064216828,544007664,719972451,309735670,283646709,1673567402,546505307,368677368,1494523953,711923939,507874739,6670324846,6472232952,922103212,1111876388,351727428,429047995,842842640,297430070,6738967378,6762023973,388497605,1662982304,1370293473,951937596,488818252,6596771144,545519333,1115120118,985746746,897446215,6751921248,447188370,384830320,336377331,530168168,282614216,444553167,1058959277,1451754591,500003565,314855255,477128284,1483998235,298867247,570060128,586447913,836215269,962194608,497387361,6670251421,1558240027,535509415,6449206831,1017492454,842849113,1043837948,967040652,1510944943,6745274862,436672029&country=us
latest_known_version: 7.2.6
latest_known_version_source: https://itunes.apple.com/lookup?id=6753807741,6760173601,6741796873,6448311069,632064380,686449807,6767364919,6473753684,1223471316,6477489729,6754134922,6760536822,983156458,284815942,1500855883,6446901002,422689480,310633997,835599320,1488269261,1641486558,535886823,1113153706,6768240254,407558537,585027354,338137227,333903271,1089294040,1605170923,518684914,297606951,389801252,1632713844,932493382,324684580,932002377,382952264,284882215,1064216828,544007664,719972451,309735670,283646709,1673567402,546505307,368677368,1494523953,711923939,507874739,6670324846,6472232952,922103212,1111876388,351727428,429047995,842842640,297430070,6738967378,6762023973,388497605,1662982304,1370293473,951937596,488818252,6596771144,545519333,1115120118,985746746,897446215,6751921248,447188370,384830320,336377331,530168168,282614216,444553167,1058959277,1451754591,500003565,314855255,477128284,1483998235,298867247,570060128,586447913,836215269,962194608,497387361,6670251421,1558240027,535509415,6449206831,1017492454,842849113,1043837948,967040652,1510944943,6745274862,436672029&country=us
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The publisher documents public-key cryptography for its communication service.
aliases: []
registry: app-store/546505307
distributions:
  - platform: ios
    store: app-store
    id: "546505307"
    url: https://apps.apple.com/us/app/zoom-workplace/id546505307
id: us.zoom.videomeetings
name: Zoom Workplace for iOS
kind: app
ecosystem: ios-apps
vendor: Zoom Communications, Inc.
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: pq-opt-in
  since_version: 6.0.10
  algorithm: Hybrid ML-KEM or Kyber with classical ECDH
  requires:
    - setting
  note: Allow and use end-to-end encryption for the meeting. All participants need Zoom Workplace 6.0.10+ or Zoom Rooms 6.1.0+. Older E2EE clients can fall back to classical encryption.
  sources:
    - url: https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0065408
      title: Using end-to-end encryption (E2EE) in Zoom meetings
      quote: Zoom Workplace desktop or mobile app version 6.0.10 or higher
      accessed: 2026-12-10
      published: null
    - url: https://www.zoom.com/en/blog/guide-to-post-quantum-end-to-end-encryption/
      title: Your guide to post-quantum end-to-end encryption and how Zoom can help
      quote: requires ML-KEM (768 or 1024) to be combined with ECDH or X25519
      accessed: 2026-12-10
      published: null
    - id: zoom-pq
      url: https://www.zoom.com/en/blog/post-quantum-encryption-zoom-meetings/
      title: How to turn on post-quantum end-to-end encryption in Zoom Meetings
      published: 2026-12-04
      quote: Zoom Meetings uses post-quantum cryptography automatically when end-to-end encryption (E2EE) is on, and every participant joins on a supported Zoom app
      accessed: 2026-12-10
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Zoom Workplace uses post-quantum key exchange in meetings with end-to-end encryption enabled and compatible clients for all participants.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://apps.apple.com/us/app/zoom-workplace/id546505307
dependencies:
  - target: tool/network-framework
    constraint: system
    usage: possible
    basis: inferred
    source: https://support.apple.com/en-us/122756
priority: high
statements:
  - url: https://www.zoom.com/en/blog/post-quantum-encryption-zoom-meetings/
    title: How to turn on post-quantum end-to-end encryption in Zoom Meetings
    published: 2026-12-04
    quote: Zoom Meetings uses post-quantum cryptography automatically when end-to-end encryption (E2EE) is on, and every participant joins on a supported Zoom app
    accessed: 2026-12-10
    kind: documentation
    publisher: Zoom
statement_hosts:
  - www.zoom.com
---

Zoom Workplace uses post-quantum key exchange in meetings with end-to-end encryption enabled and compatible clients for all participants.

## Official statements

- [How to turn on post-quantum end-to-end encryption in Zoom Meetings](<https://www.zoom.com/en/blog/post-quantum-encryption-zoom-meetings/>) · 2026-12-04
