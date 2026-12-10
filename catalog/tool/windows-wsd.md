---
schema_version: 3
description: Windows Web Services for Devices allows HTTPS metadata exchange with compatible devices.
description_source: https://learn.microsoft.com/en-us/windows/win32/wsdapi/troubleshooting-function-discovery-clients
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: Windows Web Services for Devices allows HTTPS metadata exchange with compatible devices.
aliases: []
id: windows-wsd
name: Windows Web Services for Devices (WSDAPI)
kind: software
ecosystem: tool
vendor: Microsoft
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: This trace covers WSD over HTTPS through WinHTTP when secure device communication is configured.
  sources:
    - url: https://learn.microsoft.com/en-us/windows/win32/wsdapi/capturing-winhttp-logs
      title: Microsoft WSDAPI WinHTTP diagnostics
      published: null
      accessed: 2026-12-10
      quote: WinHTTP
    - url: https://learn.microsoft.com/en-us/windows/win32/wsdapi/troubleshooting-function-discovery-clients
      title: Microsoft WSD secure metadata exchange
      published: null
      accessed: 2026-12-10
      quote: use a secure channel (HTTPS) for metadata exchange
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: This trace covers WSD over HTTPS through WinHTTP when secure device communication is configured.
  sources:
    - url: https://learn.microsoft.com/en-us/windows/win32/wsdapi/capturing-winhttp-logs
      title: Microsoft WSDAPI WinHTTP diagnostics
      published: null
      accessed: 2026-12-10
      quote: WinHTTP
    - url: https://learn.microsoft.com/en-us/windows/win32/wsdapi/troubleshooting-function-discovery-clients
      title: Microsoft WSD secure metadata exchange
      published: null
      accessed: 2026-12-10
      quote: use a secure channel (HTTPS) for metadata exchange
summary: This trace covers WSD over HTTPS through WinHTTP when secure device communication is configured.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://learn.microsoft.com/en-us/windows/win32/wsdapi/troubleshooting-function-discovery-clients
dependencies:
  - target: tool/winhttp
    constraint: Secure WSDAPI requests using WinHTTP on Windows
    usage: possible
    phase: runtime
    source: https://learn.microsoft.com/en-us/windows/win32/wsdapi/capturing-winhttp-logs
    basis: declared
---

This trace covers WSD over HTTPS through WinHTTP when secure device communication is configured.
