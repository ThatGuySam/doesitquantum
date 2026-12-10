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
  note: The selected TLS configuration and peer determine the result.
  since_version: null
  sources:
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
last_verified: 2026-12-10
confidence: primary
dependencies:
  - target: tool/schannel
    basis: declared
    phase: runtime
    usage: possible
    constraint: HTTPS in WinHTTP with the installed Windows release and Schannel policy
    source: https://learn.microsoft.com/en-us/windows/win32/winhttp/option-flags
---

WinHTTP is a Windows HTTP client API that uses the system Schannel TLS configuration.
