---
schema_version: 3
description: The WebView2 Runtime embeds the Microsoft Edge web platform in desktop applications.
description_source: https://learn.microsoft.com/en-us/deployoffice/webview2-install
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The WebView2 Runtime embeds the Microsoft Edge web platform in desktop applications.
aliases: []
id: edge-webview2
name: Microsoft Edge WebView2 Runtime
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
    - url: https://learn.microsoft.com/en-us/deployoffice/webview2-install
      title: Microsoft Edge WebView2 Runtime upstream source
      published: null
      accessed: 2026-12-10
      quote: WebView2 uses Microsoft Edge as a rendering engine
signatures:
  status: unknown
  algorithm: null
  note: The selected TLS configuration and peer determine the result.
  since_version: null
  sources:
    - url: https://learn.microsoft.com/en-us/deployoffice/webview2-install
      title: Microsoft Edge WebView2 Runtime upstream source
      published: null
      accessed: 2026-12-10
      quote: WebView2 uses Microsoft Edge as a rendering engine
summary: The WebView2 Runtime embeds the Microsoft Edge web platform in desktop applications.
last_verified: 2026-12-10
confidence: primary
dependencies:
  - target: tool/edge
    basis: declared
    phase: runtime
    usage: possible
    constraint: HTTPS requests through the Edge web platform in the installed WebView2 Runtime
    source: https://learn.microsoft.com/en-us/deployoffice/webview2-install
---

The WebView2 Runtime embeds the Microsoft Edge web platform in desktop applications.
