---
schema_version: 3
description: Telegram is a social networking app from TELEGRAM MESSENGER LLP.
description_source: https://itunes.apple.com/lookup?id=310633997,462054704,462062816,1500855883,462058435,545519333,985367838,897446215,1477110326,497799835,1474276998,6753711999,1509453185,1295203466,747648890,823766827,302584613,803453959,6473649042,490179405,1543803459,1462114288,6444276264,1451544217,6469021132,1618466427,663592361,899247664,905953485,1514260034,1475387142,6755101229,450527929,1193539993,640199958,6770233143,1444383602,425424353,836500024,6751177436,6504287215,1631624924,571213070,1531594277,1475620342,937984704,6745342698,1050171910,1037126344,784801555,6443466990,771076721,1569813296,1451685025,6767364919,6820116260,1615087040,1537056818,1573024170,6717603084,1454212375,1638061186,1538761576,6763307411,886492891,1468073139,1518721142,6756475480,360593530,1451893560,1352778147,6769354677,6742376634,1335612105,6755752326,1437809329,1153157709,6752710976,6444050820,6835834389,1661733229,6471985961,967004861,1339170533,1553223588,6749790210,6746662575,1134784923,6796287377,1560727432,6745176434,1624223891,585829637,6443989711,6485746065,1552826194,1274495053,553245401&country=us
latest_known_version: 13.3.0
latest_known_version_source: https://itunes.apple.com/lookup?id=310633997,462054704,462062816,1500855883,462058435,545519333,985367838,897446215,1477110326,497799835,1474276998,6753711999,1509453185,1295203466,747648890,823766827,302584613,803453959,6473649042,490179405,1543803459,1462114288,6444276264,1451544217,6469021132,1618466427,663592361,899247664,905953485,1514260034,1475387142,6755101229,450527929,1193539993,640199958,6770233143,1444383602,425424353,836500024,6751177436,6504287215,1631624924,571213070,1531594277,1475620342,937984704,6745342698,1050171910,1037126344,784801555,6443466990,771076721,1569813296,1451685025,6767364919,6820116260,1615087040,1537056818,1573024170,6717603084,1454212375,1638061186,1538761576,6763307411,886492891,1468073139,1518721142,6756475480,360593530,1451893560,1352778147,6769354677,6742376634,1335612105,6755752326,1437809329,1153157709,6752710976,6444050820,6835834389,1661733229,6471985961,967004861,1339170533,1553223588,6749790210,6746662575,1134784923,6796287377,1560727432,6745176434,1624223891,585829637,6443989711,6485746065,1552826194,1274495053,553245401&country=us
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: mac-app-store/747648890
distributions:
  - platform: macos
    store: mac-app-store
    id: "747648890"
    url: https://apps.apple.com/us/app/telegram/id747648890?platform=mac
id: telegram
name: Telegram for desktop
kind: app
ecosystem: desktop-apps
vendor: TELEGRAM MESSENGER LLP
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
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Telegram documents classical Diffie–Hellman for MTProto client-to-server authorization.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://apps.apple.com/us/app/telegram/id747648890
dependencies:
  - target: tool/network-framework
    constraint: system
    usage: possible
    basis: inferred
    source: https://support.apple.com/en-us/122756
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

Telegram documents classical Diffie–Hellman for MTProto client-to-server authorization.

## Official statements

- [MTProto Creating an Authorization Key](<https://core.telegram.org/mtproto/auth_key>) · read 2026-12-10
