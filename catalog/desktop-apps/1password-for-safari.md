---
schema_version: 3
description: 1Password for Safari is a utilities app from AgileBits Inc.
description_source: https://itunes.apple.com/lookup?id=310633997,462054704,462062816,1500855883,462058435,545519333,985367838,897446215,1477110326,497799835,1474276998,6753711999,1509453185,1295203466,747648890,823766827,302584613,803453959,6473649042,490179405,1543803459,1462114288,6444276264,1451544217,6469021132,1618466427,663592361,899247664,905953485,1514260034,1475387142,6755101229,450527929,1193539993,640199958,6770233143,1444383602,425424353,836500024,6751177436,6504287215,1631624924,571213070,1531594277,1475620342,937984704,6745342698,1050171910,1037126344,784801555,6443466990,771076721,1569813296,1451685025,6767364919,6820116260,1615087040,1537056818,1573024170,6717603084,1454212375,1638061186,1538761576,6763307411,886492891,1468073139,1518721142,6756475480,360593530,1451893560,1352778147,6769354677,6742376634,1335612105,6755752326,1437809329,1153157709,6752710976,6444050820,6835834389,1661733229,6471985961,967004861,1339170533,1553223588,6749790210,6746662575,1134784923,6796287377,1560727432,6745176434,1624223891,585829637,6443989711,6485746065,1552826194,1274495053,553245401&country=us
latest_known_version: 8.12.48
latest_known_version_source: https://itunes.apple.com/lookup?id=310633997,462054704,462062816,1500855883,462058435,545519333,985367838,897446215,1477110326,497799835,1474276998,6753711999,1509453185,1295203466,747648890,823766827,302584613,803453959,6473649042,490179405,1543803459,1462114288,6444276264,1451544217,6469021132,1618466427,663592361,899247664,905953485,1514260034,1475387142,6755101229,450527929,1193539993,640199958,6770233143,1444383602,425424353,836500024,6751177436,6504287215,1631624924,571213070,1531594277,1475620342,937984704,6745342698,1050171910,1037126344,784801555,6443466990,771076721,1569813296,1451685025,6767364919,6820116260,1615087040,1537056818,1573024170,6717603084,1454212375,1638061186,1538761576,6763307411,886492891,1468073139,1518721142,6756475480,360593530,1451893560,1352778147,6769354677,6742376634,1335612105,6755752326,1437809329,1153157709,6752710976,6444050820,6835834389,1661733229,6471985961,967004861,1339170533,1553223588,6749790210,6746662575,1134784923,6796287377,1560727432,6745176434,1624223891,585829637,6443989711,6485746065,1552826194,1274495053,553245401&country=us
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: mac-app-store/1569813296
distributions:
  - platform: macos
    store: mac-app-store
    id: "1569813296"
    url: https://apps.apple.com/us/app/1password-for-safari/id1569813296?platform=mac
id: 1password-for-safari
name: 1Password for Safari
kind: app
ecosystem: desktop-apps
vendor: AgileBits Inc.
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: 1Password documents hybrid TLS for its native clients and compatible browsers. The Safari extension’s own sync transport remains unverified. Apple documents automatic X25519MLKEM768 in system TLS from iOS, iPadOS and macOS 26 when compatible endpoints use URLSession or Network.framework. This build’s use and negotiation are unverified.
  sources:
    - id: onepassword-native
      url: https://1password.com/blog/post-quantum-tls-without-code-changes
      title: How we deployed post-quantum TLS without any code changes
      published: 2026-09-21
      quote: Our first-party clients and endpoints now negotiate that hybrid group.
      accessed: 2026-12-10
    - id: onepassword-web
      url: https://1password.com/blog/post-quantum-cryptography
      title: A first step toward post-quantum security
      published: 2026-03-31
      quote: 1Password now supports hybrid post-quantum key exchange (X25519MLKEM768) for all 1Password web application connections.
      accessed: 2026-12-10
    - id: onepassword-passkey
      url: https://releases.1password.com/b5x/stable/8.12.44/
      title: 1Password in the browser 8.12.44
      published: 2026-11-03
      quote: You can now save and sign in with post-quantum passkeys on sites that support them.
      accessed: 2026-12-10
    - id: apple-tls
      url: https://support.apple.com/en-us/122756
      title: Prepare your network for quantum-secure encryption in TLS
      published: 2026-06-18
      quote: TLS-protected connections will automatically advertise support for hybrid, quantum-secure key exchange in TLS 1.3.
      accessed: 2026-12-10
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: 1Password documents hybrid TLS for its native clients and compatible browsers.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://apps.apple.com/us/app/1password-for-safari/id1569813296
dependencies:
  - target: tool/network-framework
    constraint: system
    usage: possible
    basis: inferred
    source: https://support.apple.com/en-us/122756
priority: high
statements:
  - url: https://releases.1password.com/b5x/stable/8.12.44/
    title: 1Password in the browser 8.12.44
    published: 2026-11-03
    quote: You can now save and sign in with post-quantum passkeys on sites that support them.
    accessed: 2026-12-10
    kind: release-notes
    publisher: 1Password
  - url: https://1password.com/blog/post-quantum-tls-without-code-changes
    title: How we deployed post-quantum TLS without any code changes
    published: 2026-09-21
    quote: Our first-party clients and endpoints now negotiate that hybrid group.
    accessed: 2026-12-10
    kind: announcement
    publisher: 1Password
  - url: https://1password.com/blog/post-quantum-cryptography
    title: A first step toward post-quantum security
    published: 2026-03-31
    quote: 1Password now supports hybrid post-quantum key exchange (X25519MLKEM768) for all 1Password web application connections.
    accessed: 2026-12-10
    kind: announcement
    publisher: 1Password
statement_hosts:
  - 1password.com
  - releases.1password.com
---

1Password documents hybrid TLS for its native clients and compatible browsers.

## Official statements

- [1Password in the browser 8.12.44](<https://releases.1password.com/b5x/stable/8.12.44/>) · 2026-11-03
- [How we deployed post-quantum TLS without any code changes](<https://1password.com/blog/post-quantum-tls-without-code-changes>) · 2026-09-21
- [A first step toward post-quantum security](<https://1password.com/blog/post-quantum-cryptography>) · 2026-03-31
