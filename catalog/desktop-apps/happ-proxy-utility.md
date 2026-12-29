---
schema_version: 3
description: Happ - Proxy Utility is a utilities app from Flyfrog LLC.
description_source: https://itunes.apple.com/lookup?id=310633997,462054704,462062816,1500855883,462058435,545519333,985367838,897446215,1477110326,497799835,1474276998,6753711999,1509453185,1295203466,747648890,823766827,302584613,803453959,6473649042,490179405,1543803459,1462114288,6444276264,1451544217,6469021132,1618466427,663592361,899247664,905953485,1514260034,1475387142,6755101229,450527929,1193539993,640199958,6770233143,1444383602,425424353,836500024,6751177436,6504287215,1631624924,571213070,1531594277,1475620342,937984704,6745342698,1050171910,1037126344,784801555,6443466990,771076721,1569813296,1451685025,6767364919,6820116260,1615087040,1537056818,1573024170,6717603084,1454212375,1638061186,1538761576,6763307411,886492891,1468073139,1518721142,6756475480,360593530,1451893560,1352778147,6769354677,6742376634,1335612105,6755752326,1437809329,1153157709,6752710976,6444050820,6835834389,1661733229,6471985961,967004861,1339170533,1553223588,6749790210,6746662575,1134784923,6796287377,1560727432,6745176434,1624223891,585829637,6443989711,6485746065,1552826194,1274495053,553245401&country=us
latest_known_version: null
latest_known_version_source: https://itunes.apple.com/lookup?id=310633997,462054704,462062816,1500855883,462058435,545519333,985367838,897446215,1477110326,497799835,1474276998,6753711999,1509453185,1295203466,747648890,823766827,302584613,803453959,6473649042,490179405,1543803459,1462114288,6444276264,1451544217,6469021132,1618466427,663592361,899247664,905953485,1514260034,1475387142,6755101229,450527929,1193539993,640199958,6770233143,1444383602,425424353,836500024,6751177436,6504287215,1631624924,571213070,1531594277,1475620342,937984704,6745342698,1050171910,1037126344,784801555,6443466990,771076721,1569813296,1451685025,6767364919,6820116260,1615087040,1537056818,1573024170,6717603084,1454212375,1638061186,1538761576,6763307411,886492891,1468073139,1518721142,6756475480,360593530,1451893560,1352778147,6769354677,6742376634,1335612105,6755752326,1437809329,1153157709,6752710976,6444050820,6835834389,1661733229,6471985961,967004861,1339170533,1553223588,6749790210,6746662575,1134784923,6796287377,1560727432,6745176434,1624223891,585829637,6443989711,6485746065,1552826194,1274495053,553245401&country=us
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: mac-app-store/6504287215
distributions:
  - platform: macos
    store: mac-app-store
    id: "6504287215"
    url: https://apps.apple.com/us/app/happ-proxy-utility/id6504287215?platform=mac
id: happ-proxy-utility
name: Happ - Proxy Utility
kind: app
ecosystem: desktop-apps
vendor: Flyfrog LLC
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: First-party sources checked 2026-12-10. The build’s default post-quantum key exchange remains unverified. Apple documents automatic X25519MLKEM768 in system TLS from iOS, iPadOS and macOS 26 when compatible endpoints use URLSession or Network.framework. This build’s use and negotiation are unverified.
  sources:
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
summary: macOS 26 offers X25519MLKEM768 through system TLS. Whether Happ uses those defaults for outbound connections remains unverified.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://apps.apple.com/us/app/happ-proxy-utility/id6504287215
dependencies:
  - basis: bundled-observed
    constraint: "*"
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/github.com/andybalholm/brotli
    usage: possible
  - basis: bundled-observed
    constraint: v1.7.0
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/github.com/fsnotify/fsnotify
    usage: possible
  - basis: bundled-observed
    constraint: v1.0.1-0.20220118164431-d8423dcdf344
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/github.com/ghodss/yaml
    usage: possible
  - basis: bundled-observed
    constraint: v5.2.2
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/github.com/go-chi/chi/v5
    usage: possible
  - basis: bundled-observed
    constraint: v1.1.3
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/github.com/google/btree
    usage: possible
  - basis: bundled-observed
    constraint: v1.6.0
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/github.com/google/uuid
    usage: possible
  - basis: bundled-observed
    constraint: v1.5.3
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/github.com/gorilla/websocket
    usage: possible
  - basis: bundled-observed
    constraint: "*"
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/github.com/klauspost/compress
    usage: possible
  - basis: bundled-observed
    constraint: "*"
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/github.com/klauspost/cpuid/v2
    usage: possible
  - basis: bundled-observed
    constraint: "*"
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/github.com/miekg/dns
    usage: possible
  - basis: bundled-observed
    constraint: v1.9.5
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/github.com/pelletier/go-toml
    usage: possible
  - basis: bundled-observed
    constraint: v1.8.3-0.20260301010127-aa6edf4b11af
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/github.com/refraction-networking/utls
    usage: possible
  - basis: bundled-observed
    constraint: v3.0.1
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/github.com/robfig/cron/v3
    usage: possible
  - basis: bundled-observed
    constraint: v1.9.1
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/github.com/spf13/cobra
    usage: possible
  - basis: bundled-observed
    constraint: v1.0.6
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/github.com/spf13/pflag
    usage: possible
  - basis: bundled-observed
    constraint: v1.11.0
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/go.uber.org/multierr
    usage: possible
  - basis: bundled-observed
    constraint: v1.27.0
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/go.uber.org/zap
    usage: possible
  - basis: bundled-observed
    constraint: "*"
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/golang.org/x/crypto
    usage: possible
  - basis: bundled-observed
    constraint: "*"
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/golang.org/x/exp
    usage: possible
  - basis: bundled-observed
    constraint: v0.27.0
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/golang.org/x/mod
    usage: possible
  - basis: bundled-observed
    constraint: "*"
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/golang.org/x/net
    usage: possible
  - basis: bundled-observed
    constraint: "*"
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/golang.org/x/sync
    usage: possible
  - basis: bundled-observed
    constraint: "*"
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/golang.org/x/sys
    usage: possible
  - basis: bundled-observed
    constraint: v0.34.0
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/golang.org/x/term
    usage: possible
  - basis: bundled-observed
    constraint: "*"
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/golang.org/x/text
    usage: possible
  - basis: bundled-observed
    constraint: v0.9.0
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/golang.org/x/time
    usage: possible
  - basis: bundled-observed
    constraint: v1.84.0
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/google.golang.org/grpc
    usage: possible
  - basis: bundled-observed
    constraint: v1.36.12
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/google.golang.org/protobuf
    usage: possible
  - basis: bundled-observed
    constraint: v2.4.0
    source: https://github.com/Happ-proxy/happ-desktop/releases/download/4.8.17/Happ.macOS.universal.dmg
    target: go/gopkg.in/yaml
    usage: possible
  - basis: inferred
    constraint: system
    source: https://support.apple.com/en-us/122756
    target: tool/network-framework
    usage: possible
priority: high
---

macOS 26 offers X25519MLKEM768 through system TLS. Whether Happ uses those defaults for outbound connections remains unverified.

Mac App Store distribution. The shared Apple ID returned iOS metadata, so the Mac build version requires its own source.
