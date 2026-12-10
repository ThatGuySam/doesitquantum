---
schema_version: 3
description: Microsoft Teams is a business app from Microsoft Corporation.
description_source: https://itunes.apple.com/lookup?id=6753807741,6760173601,6741796873,6448311069,632064380,686449807,6767364919,6473753684,1223471316,6477489729,6754134922,6760536822,983156458,284815942,1500855883,6446901002,422689480,310633997,835599320,1488269261,1641486558,535886823,1113153706,6768240254,407558537,585027354,338137227,333903271,1089294040,1605170923,518684914,297606951,389801252,1632713844,932493382,324684580,932002377,382952264,284882215,1064216828,544007664,719972451,309735670,283646709,1673567402,546505307,368677368,1494523953,711923939,507874739,6670324846,6472232952,922103212,1111876388,351727428,429047995,842842640,297430070,6738967378,6762023973,388497605,1662982304,1370293473,951937596,488818252,6596771144,545519333,1115120118,985746746,897446215,6751921248,447188370,384830320,336377331,530168168,282614216,444553167,1058959277,1451754591,500003565,314855255,477128284,1483998235,298867247,570060128,586447913,836215269,962194608,497387361,6670251421,1558240027,535509415,6449206831,1017492454,842849113,1043837948,967040652,1510944943,6745274862,436672029&country=us
latest_known_version: 8.21.2
latest_known_version_source: https://itunes.apple.com/lookup?id=6753807741,6760173601,6741796873,6448311069,632064380,686449807,6767364919,6473753684,1223471316,6477489729,6754134922,6760536822,983156458,284815942,1500855883,6446901002,422689480,310633997,835599320,1488269261,1641486558,535886823,1113153706,6768240254,407558537,585027354,338137227,333903271,1089294040,1605170923,518684914,297606951,389801252,1632713844,932493382,324684580,932002377,382952264,284882215,1064216828,544007664,719972451,309735670,283646709,1673567402,546505307,368677368,1494523953,711923939,507874739,6670324846,6472232952,922103212,1111876388,351727428,429047995,842842640,297430070,6738967378,6762023973,388497605,1662982304,1370293473,951937596,488818252,6596771144,545519333,1115120118,985746746,897446215,6751921248,447188370,384830320,336377331,530168168,282614216,444553167,1058959277,1451754591,500003565,314855255,477128284,1483998235,298867247,570060128,586447913,836215269,962194608,497387361,6670251421,1558240027,535509415,6449206831,1017492454,842849113,1043837948,967040652,1510944943,6745274862,436672029&country=us
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: app-store/1113153706
distributions:
  - platform: ios
    store: app-store
    id: "1113153706"
    url: https://apps.apple.com/us/app/microsoft-teams/id1113153706
id: com.microsoft.skype.teams
name: Microsoft Teams for iOS
kind: app
ecosystem: ios-apps
vendor: Microsoft Corporation
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: Microsoft says Teams uses DTLS for E2EE media and TLS 1.3 for meeting key management. The key-exchange groups remain unverified. Apple documents automatic X25519MLKEM768 in system TLS from iOS, iPadOS and macOS 26 when compatible endpoints use URLSession or Network.framework. This build’s use and negotiation are unverified.
  sources:
    - id: teams-transport
      url: https://learn.microsoft.com/en-us/MicrosoftTeams/teams-encryption
      title: Encryption in Microsoft Teams
      published: null
      quote: Teams uses DTLS to encrypt peer-to-peer media for both E2EE calls and meetings.
      accessed: 2026-12-10
    - id: microsoft-2026
      url: https://www.microsoft.com/en-us/security/blog/2026/06/30/microsoft-advances-quantum-safe-security-as-the-risk-timeline-shifts/
      title: Accelerating the quantum-safe timeline
      published: 2026-06-30
      quote: we are acting on this shift by bringing our quantum-safe timeline forward
      accessed: 2026-12-10
    - id: microsoft-2025
      url: https://www.microsoft.com/en-us/security/blog/2025/08/20/quantum-safe-security-progress-towards-next-generation-cryptography/
      title: "Quantum-safe security: Progress towards next-generation cryptography"
      published: 2025-08-20
      quote: we previewed PQC capabilities for Windows Insiders and Linux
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
summary: Microsoft says Teams uses DTLS for E2EE media and TLS 1.3 for meeting key management.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://apps.apple.com/us/app/microsoft-teams/id1113153706
dependencies:
  - target: tool/network-framework
    constraint: system
    usage: possible
    basis: inferred
    source: https://support.apple.com/en-us/122756
priority: high
statements:
  - url: https://learn.microsoft.com/en-us/MicrosoftTeams/teams-encryption
    title: Encryption in Microsoft Teams
    published: null
    quote: Teams uses DTLS to encrypt peer-to-peer media for both E2EE calls and meetings.
    accessed: 2026-12-10
    kind: documentation
    publisher: Microsoft
statement_hosts:
  - learn.microsoft.com
---

Microsoft says Teams uses DTLS for E2EE media and TLS 1.3 for meeting key management.

## Official statements

- [Encryption in Microsoft Teams](<https://learn.microsoft.com/en-us/MicrosoftTeams/teams-encryption>) · read 2026-12-10
