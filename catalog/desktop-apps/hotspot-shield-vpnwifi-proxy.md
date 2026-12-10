---
schema_version: 3
description: Hotspot Shield VPN—Wifi Proxy is a productivity app from AnchorFree, LLC.
description_source: https://itunes.apple.com/lookup?id=310633997,462054704,462062816,1500855883,462058435,545519333,985367838,897446215,1477110326,497799835,1474276998,6753711999,1509453185,1295203466,747648890,823766827,302584613,803453959,6473649042,490179405,1543803459,1462114288,6444276264,1451544217,6469021132,1618466427,663592361,899247664,905953485,1514260034,1475387142,6755101229,450527929,1193539993,640199958,6770233143,1444383602,425424353,836500024,6751177436,6504287215,1631624924,571213070,1531594277,1475620342,937984704,6745342698,1050171910,1037126344,784801555,6443466990,771076721,1569813296,1451685025,6767364919,6820116260,1615087040,1537056818,1573024170,6717603084,1454212375,1638061186,1538761576,6763307411,886492891,1468073139,1518721142,6756475480,360593530,1451893560,1352778147,6769354677,6742376634,1335612105,6755752326,1437809329,1153157709,6752710976,6444050820,6835834389,1661733229,6471985961,967004861,1339170533,1553223588,6749790210,6746662575,1134784923,6796287377,1560727432,6745176434,1624223891,585829637,6443989711,6485746065,1552826194,1274495053,553245401&country=us
latest_known_version: 6.21.0
latest_known_version_source: https://itunes.apple.com/lookup?id=310633997,462054704,462062816,1500855883,462058435,545519333,985367838,897446215,1477110326,497799835,1474276998,6753711999,1509453185,1295203466,747648890,823766827,302584613,803453959,6473649042,490179405,1543803459,1462114288,6444276264,1451544217,6469021132,1618466427,663592361,899247664,905953485,1514260034,1475387142,6755101229,450527929,1193539993,640199958,6770233143,1444383602,425424353,836500024,6751177436,6504287215,1631624924,571213070,1531594277,1475620342,937984704,6745342698,1050171910,1037126344,784801555,6443466990,771076721,1569813296,1451685025,6767364919,6820116260,1615087040,1537056818,1573024170,6717603084,1454212375,1638061186,1538761576,6763307411,886492891,1468073139,1518721142,6756475480,360593530,1451893560,1352778147,6769354677,6742376634,1335612105,6755752326,1437809329,1153157709,6752710976,6444050820,6835834389,1661733229,6471985961,967004861,1339170533,1553223588,6749790210,6746662575,1134784923,6796287377,1560727432,6745176434,1624223891,585829637,6443989711,6485746065,1552826194,1274495053,553245401&country=us
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: mac-app-store/771076721
distributions:
  - platform: macos
    store: mac-app-store
    id: "771076721"
    url: https://apps.apple.com/us/app/hotspot-shield-vpn-wifi-proxy/id771076721?platform=mac
id: hotspot-shield-vpnwifi-proxy
name: Hotspot Shield VPN—Wifi Proxy
kind: app
ecosystem: desktop-apps
vendor: AnchorFree, LLC
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: Hotspot Shield documents classical Hydra on Windows. The Mac App Store build’s effective default protocol and key exchange remain unverified. Apple documents automatic X25519MLKEM768 in system TLS from iOS, iPadOS and macOS 26 when compatible endpoints use URLSession or Network.framework. This build’s use and negotiation are unverified.
  sources:
    - id: hotspot-hydra
      url: https://support.hotspotshield.com/en/windows-hotspot-shield/security-and-privacy/does-hotspot-shield-allow-the-hydra-code-to-be-audited-by-third-party-experts
      title: Does Hotspot Shield allow the Hydra code to be audited by third-party experts?
      published: null
      quote: It uses RSA certificates with 2048 bit key for server authentication and Elliptic Curve Diffie-Hellman algorithm (ECDHE) for Ephemeral Key Exchange.
      accessed: 2026-12-10
    - id: hotspot-modes
      url: https://support.hotspotshield.com/en/general/announcements/which-vpn-protocol-should-i-choose
      title: Which VPN protocol should I choose?
      published: null
      quote: We recommend using Hydra or Automatic whenever possible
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
summary: Hotspot Shield documents classical Hydra on Windows.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://apps.apple.com/us/app/hotspot-shield-vpn-wifi-proxy/id771076721
dependencies:
  - target: tool/network-framework
    constraint: system
    usage: possible
    basis: inferred
    source: https://support.apple.com/en-us/122756
priority: high
statements:
  - url: https://support.hotspotshield.com/en/windows-hotspot-shield/security-and-privacy/does-hotspot-shield-allow-the-hydra-code-to-be-audited-by-third-party-experts
    title: Does Hotspot Shield allow the Hydra code to be audited by third-party experts?
    published: null
    quote: It uses RSA certificates with 2048 bit key for server authentication and Elliptic Curve Diffie-Hellman algorithm (ECDHE) for Ephemeral Key Exchange.
    accessed: 2026-12-10
    kind: documentation
    publisher: Hotspot Shield
  - url: https://support.hotspotshield.com/en/general/announcements/which-vpn-protocol-should-i-choose
    title: Which VPN protocol should I choose?
    published: null
    quote: We recommend using Hydra or Automatic whenever possible
    accessed: 2026-12-10
    kind: documentation
    publisher: Hotspot Shield
statement_hosts:
  - support.hotspotshield.com
---

Hotspot Shield documents classical Hydra on Windows.

## Official statements

- [Does Hotspot Shield allow the Hydra code to be audited by third-party experts?](<https://support.hotspotshield.com/en/windows-hotspot-shield/security-and-privacy/does-hotspot-shield-allow-the-hydra-code-to-be-audited-by-third-party-experts>) · read 2026-12-10
- [Which VPN protocol should I choose?](<https://support.hotspotshield.com/en/general/announcements/which-vpn-protocol-should-i-choose>) · read 2026-12-10
