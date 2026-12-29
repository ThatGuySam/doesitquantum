---
schema_version: 3
description: The WebView2 Runtime embeds the Microsoft Edge web platform in desktop applications.
description_source: https://learn.microsoft.com/en-us/microsoft-365-apps/deploy/webview2-install
latest_known_version: "159.0.4402.78"
latest_known_version_source: https://developer.microsoft.com/en-us/microsoft-edge/webview2/
latest_known_version_checked: 2026-12-22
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
    - url: https://learn.microsoft.com/en-us/microsoft-365-apps/deploy/webview2-install
      title: Microsoft Edge WebView2 Runtime upstream source
      published: null
      accessed: 2026-12-12
      quote: WebView2 uses Microsoft Edge as a rendering engine
    - url: https://developer.microsoft.com/en-us/microsoft-edge/webview2/
      title: "Microsoft WebView2 Fixed Version Runtime download selector"
      published: null
      accessed: "2026-12-22"
      quote: "159.0.4402.78"
signatures:
  status: unknown
  algorithm: null
  note: The selected TLS configuration and peer determine the result.
  since_version: null
  sources:
    - url: https://learn.microsoft.com/en-us/microsoft-365-apps/deploy/webview2-install
      title: Microsoft Edge WebView2 Runtime upstream source
      published: null
      accessed: 2026-12-12
      quote: WebView2 uses Microsoft Edge as a rendering engine
summary: The WebView2 Runtime embeds the Microsoft Edge web platform in desktop applications.
last_verified: 2026-12-22
confidence: primary
dependencies:
  - target: tool/edge
    basis: inferred
    phase: runtime
    usage: possible
    constraint: Same-version Edge and Evergreen WebView2 installations on eligible systems
    source: https://raw.githubusercontent.com/MicrosoftDocs/edge-developer/e5ec98f0659decf7ad6a14a53f47b303204ef074/microsoft-edge/webview2/concepts/distribution.md
    relationship: context
    scope: Production applications use the WebView2 Runtime. Matching Evergreen and Edge versions may share files on eligible systems.
---

The WebView2 Runtime embeds the Microsoft Edge web platform in desktop applications.
