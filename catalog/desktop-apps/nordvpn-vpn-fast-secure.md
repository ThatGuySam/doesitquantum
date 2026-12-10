---
schema_version: 3
description: "NordVPN: VPN Fast & Secure is a utilities app from Nordvpn S.A."
description_source: https://itunes.apple.com/lookup?id=310633997,462054704,462062816,1500855883,462058435,545519333,985367838,897446215,1477110326,497799835,1474276998,6753711999,1509453185,1295203466,747648890,823766827,302584613,803453959,6473649042,490179405,1543803459,1462114288,6444276264,1451544217,6469021132,1618466427,663592361,899247664,905953485,1514260034,1475387142,6755101229,450527929,1193539993,640199958,6770233143,1444383602,425424353,836500024,6751177436,6504287215,1631624924,571213070,1531594277,1475620342,937984704,6745342698,1050171910,1037126344,784801555,6443466990,771076721,1569813296,1451685025,6767364919,6820116260,1615087040,1537056818,1573024170,6717603084,1454212375,1638061186,1538761576,6763307411,886492891,1468073139,1518721142,6756475480,360593530,1451893560,1352778147,6769354677,6742376634,1335612105,6755752326,1437809329,1153157709,6752710976,6444050820,6835834389,1661733229,6471985961,967004861,1339170533,1553223588,6749790210,6746662575,1134784923,6796287377,1560727432,6745176434,1624223891,585829637,6443989711,6485746065,1552826194,1274495053,553245401&country=us
latest_known_version: null
latest_known_version_source: https://itunes.apple.com/lookup?id=310633997,462054704,462062816,1500855883,462058435,545519333,985367838,897446215,1477110326,497799835,1474276998,6753711999,1509453185,1295203466,747648890,823766827,302584613,803453959,6473649042,490179405,1543803459,1462114288,6444276264,1451544217,6469021132,1618466427,663592361,899247664,905953485,1514260034,1475387142,6755101229,450527929,1193539993,640199958,6770233143,1444383602,425424353,836500024,6751177436,6504287215,1631624924,571213070,1531594277,1475620342,937984704,6745342698,1050171910,1037126344,784801555,6443466990,771076721,1569813296,1451685025,6767364919,6820116260,1615087040,1537056818,1573024170,6717603084,1454212375,1638061186,1538761576,6763307411,886492891,1468073139,1518721142,6756475480,360593530,1451893560,1352778147,6769354677,6742376634,1335612105,6755752326,1437809329,1153157709,6752710976,6444050820,6835834389,1661733229,6471985961,967004861,1339170533,1553223588,6749790210,6746662575,1134784923,6796287377,1560727432,6745176434,1624223891,585829637,6443989711,6485746065,1552826194,1274495053,553245401&country=us
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: mac-app-store/905953485
distributions:
  - platform: macos
    store: mac-app-store
    id: "905953485"
    url: https://apps.apple.com/us/app/nordvpn-vpn-fast-secure/id905953485?platform=mac
id: nordvpn-vpn-fast-secure
name: "NordVPN: VPN Fast & Secure"
kind: app
ecosystem: desktop-apps
vendor: Nordvpn S.A.
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: pq-opt-in
  since_version: 8.36 (Mac App Store)
  algorithm: null
  note: Enable the post-quantum setting and use NordLynx. The Mac App Store build added the toggle in 8.36. Dedicated servers, obfuscated servers, Meshnet and other protocols are excluded.
  sources:
    - id: nord-mac
      url: https://nordvpn.com/blog/nordvpn-mac-release-notes/
      title: NordVPN for macOS release notes
      published: null
      quote: all you need to do is go to your general settings and toggle on the switch.
      accessed: 2026-12-10
    - id: nord-support
      url: https://support.nordvpn.com/hc/en-us/articles/30046321712529-What-is-NordVPN-post-quantum-encryption
      title: What is NordVPN post-quantum encryption?
      published: null
      quote: Post-quantum encryption works only with the NordLynx protocol.
      accessed: 2026-12-10
  requires:
    - setting
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Enable the post-quantum setting and use NordLynx.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://apps.apple.com/us/app/nordvpn-vpn-fast-secure/id905953485
dependencies:
  - basis: bundled-observed
    constraint: v1.2.1
    source: https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.17.1/NordVPN.pkg
    target: go/github.com/PuerkitoBio/purell
    usage: possible
  - basis: bundled-observed
    constraint: v1.2.1
    source: https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.17.1/NordVPN.pkg
    target: go/github.com/andybalholm/brotli
    usage: possible
  - basis: bundled-observed
    constraint: v1.1.1
    source: https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.17.1/NordVPN.pkg
    target: go/github.com/davecgh/go-spew
    usage: possible
  - basis: bundled-observed
    constraint: v1.19.0
    source: https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.17.1/NordVPN.pkg
    target: go/github.com/fatih/color
    usage: possible
  - basis: bundled-observed
    constraint: v1.4.13
    source: https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.17.1/NordVPN.pkg
    target: go/github.com/gabriel-vasile/mimetype
    usage: possible
  - basis: bundled-observed
    constraint: v0.14.1
    source: https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.17.1/NordVPN.pkg
    target: go/github.com/go-playground/locales
    usage: possible
  - basis: bundled-observed
    constraint: v0.18.1
    source: https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.17.1/NordVPN.pkg
    target: go/github.com/go-playground/universal-translator
    usage: possible
  - basis: bundled-observed
    constraint: v10.30.2
    source: https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.17.1/NordVPN.pkg
    target: go/github.com/go-playground/validator/v10
    usage: possible
  - basis: bundled-observed
    constraint: v1.20.3
    source: https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.17.1/NordVPN.pkg
    target: go/github.com/klauspost/compress
    usage: possible
  - basis: bundled-observed
    constraint: v1.4.0
    source: https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.17.1/NordVPN.pkg
    target: go/github.com/leodido/go-urn
    usage: possible
  - basis: bundled-observed
    constraint: v0.1.14
    source: https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.17.1/NordVPN.pkg
    target: go/github.com/mattn/go-colorable
    usage: possible
  - basis: bundled-observed
    constraint: v0.0.22
    source: https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.17.1/NordVPN.pkg
    target: go/github.com/mattn/go-isatty
    usage: possible
  - basis: bundled-observed
    constraint: v1.14.44
    source: https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.17.1/NordVPN.pkg
    target: go/github.com/mattn/go-sqlite3
    usage: possible
  - basis: bundled-observed
    constraint: v0.9.1
    source: https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.17.1/NordVPN.pkg
    target: go/github.com/pkg/errors
    usage: possible
  - basis: bundled-observed
    constraint: v1.0.0
    source: https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.17.1/NordVPN.pkg
    target: go/github.com/pmezard/go-difflib
    usage: possible
  - basis: bundled-observed
    constraint: v0.5.3
    source: https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.17.1/NordVPN.pkg
    target: go/github.com/stretchr/objx
    usage: possible
  - basis: bundled-observed
    constraint: v1.11.1
    source: https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.17.1/NordVPN.pkg
    target: go/github.com/stretchr/testify
    usage: possible
  - basis: bundled-observed
    constraint: v0.58.0
    source: https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.17.1/NordVPN.pkg
    target: go/golang.org/x/crypto
    usage: possible
  - basis: bundled-observed
    constraint: v0.61.0
    source: https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.17.1/NordVPN.pkg
    target: go/golang.org/x/net
    usage: possible
  - basis: bundled-observed
    constraint: v0.24.0
    source: https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.17.1/NordVPN.pkg
    target: go/golang.org/x/sync
    usage: possible
  - basis: bundled-observed
    constraint: v0.49.0
    source: https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.17.1/NordVPN.pkg
    target: go/golang.org/x/sys
    usage: possible
  - basis: bundled-observed
    constraint: v0.43.0
    source: https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.17.1/NordVPN.pkg
    target: go/golang.org/x/text
    usage: possible
  - basis: bundled-observed
    constraint: v3.0.1
    source: https://downloads.nordcdn.com/apps/macos/generic/NordVPN-OpenVPN/10.17.1/NordVPN.pkg
    target: go/gopkg.in/yaml
    usage: possible
  - basis: inferred
    constraint: system
    source: https://support.apple.com/en-us/122756
    target: tool/network-framework
    usage: possible
priority: high
statements:
  - url: https://support.nordvpn.com/hc/en-us/articles/30046321712529-What-is-NordVPN-post-quantum-encryption
    title: What is NordVPN post-quantum encryption?
    published: null
    quote: Post-quantum encryption works only with the NordLynx protocol.
    accessed: 2026-12-10
    kind: documentation
    publisher: NordVPN
  - url: https://nordvpn.com/blog/nordvpn-mac-release-notes/
    title: NordVPN for macOS release notes
    published: null
    quote: all you need to do is go to your general settings and toggle on the switch.
    accessed: 2026-12-10
    kind: release-notes
    publisher: NordVPN
statement_hosts:
  - nordvpn.com
  - support.nordvpn.com
---

Mac App Store distribution. The shared Apple ID returned iOS metadata, so the Mac build version requires its own source.

## Official statements

- [What is NordVPN post-quantum encryption?](<https://support.nordvpn.com/hc/en-us/articles/30046321712529-What-is-NordVPN-post-quantum-encryption>) · read 2026-12-10
- [NordVPN for macOS release notes](<https://nordvpn.com/blog/nordvpn-mac-release-notes/>) · read 2026-12-10
