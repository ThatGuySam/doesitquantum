---
schema_version: 3
description: WinHTTP is a Windows HTTP client API that uses the system Schannel TLS configuration.
description_source: https://learn.microsoft.com/en-us/windows/win32/winhttp/option-flags
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: WinHTTP is a Windows HTTP client API that uses the system Schannel TLS configuration.
aliases: []
id: winhttp
name: Windows HTTP Services (WinHTTP)
kind: software
ecosystem: tool
vendor: Microsoft
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  algorithm: null
  note: Microsoft lists ML-KEM groups as disabled by default on Windows 11 24H2 and later and Windows Server 2025. Check the Schannel settings and peer for the WinHTTP connection.
  since_version: null
  sources:
    - url: https://learn.microsoft.com/en-us/windows/win32/secauthn/tls-supported-groups-in-windows-11-24h2-and-later
      title: Microsoft Schannel ML-KEM groups on Windows 11 24H2 and later
      published: null
      accessed: 2027-01-01
      quote: "NEW post-quantum ML-KEM groups are now available in the latest Windows builds for Windows 11 24H2+ and Windows Server 2025. These groups are disabled by default, and must be enabled using one of the configuration methods linked at the end of this article."
    - url: https://learn.microsoft.com/en-us/windows/win32/winhttp/option-flags
      title: Windows HTTP Services (WinHTTP) upstream source
      published: null
      accessed: 2026-12-10
      quote: overruled by Secure Channel (Schannel) configuration settings
signatures:
  status: unknown
  algorithm: null
  note: The selected TLS configuration and peer determine the result.
  since_version: null
  sources:
    - url: https://learn.microsoft.com/en-us/windows/win32/winhttp/option-flags
      title: Windows HTTP Services (WinHTTP) upstream source
      published: null
      accessed: 2026-12-10
      quote: overruled by Secure Channel (Schannel) configuration settings
summary: WinHTTP is a Windows HTTP client API that uses the system Schannel TLS configuration.
last_verified: 2027-01-01
confidence: primary
dependencies:
  - target: tool/schannel
    basis: declared
    phase: runtime
    usage: possible
    constraint: HTTPS in WinHTTP with the installed Windows release and Schannel policy
    source: https://learn.microsoft.com/en-us/windows/win32/winhttp/option-flags
headline_scope: winhttp-https
scopes:
  - id: winhttp-https
    label: WinHTTP requests over Schannel
    operation: tls
    plane: data
    applies_when: A Windows client makes a certificate-authenticated HTTPS request through WinHTTP using the system Schannel TLS stack.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - transport-1
      - transport-2
      - transport-3
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: tls-exchange
        group: transport
        role: client
        capability: key_exchange
        feature: WinHTTP requests over Schannel
        target: tool/schannel
        version_constraint: Schannel on the installed Windows build
        applies_when: A Windows client makes a certificate-authenticated HTTPS request through WinHTTP using the system Schannel TLS stack.
        source_refs:
          - transport-1
          - transport-2
          - transport-3
        selection: selected
        evaluation:
          status: unresolved
          note: The Windows build, Schannel policy, application settings and peer credentials determine the handshake.
      - id: tls-signatures
        group: transport
        role: client
        capability: signatures
        feature: WinHTTP requests over Schannel
        target: tool/schannel
        version_constraint: Schannel on the installed Windows build
        applies_when: A Windows client makes a certificate-authenticated HTTPS request through WinHTTP using the system Schannel TLS stack.
        source_refs:
          - transport-1
          - transport-2
          - transport-3
        selection: selected
        evaluation:
          status: unresolved
          note: The Windows build, Schannel policy, application settings and peer credentials determine the handshake.
scope_sources:
  - id: transport-1
    title: Microsoft WinHTTP handshake handling
    url: https://raw.githubusercontent.com/MicrosoftDocs/win32/bc82a65f74ef2c4f2f44a3d7db5f7cfebfdc3583/desktop-src/WinHttp/ssl-in-winhttp.md
    published: null
    accessed: 2026-12-29
    quote: While the details of the SSL handshake and transaction are handled internally, WinHTTP enables you to retrieve encryption levels, specify the security protocol, and interact with server and client certificates.
  - id: transport-2
    title: WinHTTP request security information
    url: https://raw.githubusercontent.com/MicrosoftDocs/win32/bc82a65f74ef2c4f2f44a3d7db5f7cfebfdc3583/desktop-src/WinHttp/option-flags.md
    published: null
    accessed: 2026-12-29
    quote: |-
      ## WINHTTP_OPTION_SECURITY_INFO

      Retreives the SChannel connection and cipher information for a request.
  - id: transport-3
    title: Microsoft WinHTTP and Schannel protocol policy
    url: https://raw.githubusercontent.com/MicrosoftDocs/win32/bc82a65f74ef2c4f2f44a3d7db5f7cfebfdc3583/desktop-src/WinHttp/option-flags.md
    published: null
    accessed: 2026-12-29
    quote: The WinHTTP-specified protocols can be overruled by Secure Channel (Schannel) configuration settings that may disable protocols.
---

WinHTTP is a Windows HTTP client API that uses the system Schannel TLS configuration.
