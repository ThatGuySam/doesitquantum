---
schema_version: 1
id: "safari"
name: "Safari"
kind: "app"
ecosystem: "tool"
vendor: "Apple"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "26 (on OS 26)"
  algorithm: "X25519MLKEM768"
  note: "inherits from: network-framework >= 26 on the documented Apple OS releases."
  sources:
    - url: "https://support.apple.com/en-us/122756"
      title: "Prepare your network for quantum-secure encryption in TLS - Apple Support"
      published: null
      accessed: "2026-12-03"
      quote: "TLS-protected connections will automatically advertise support for hybrid, quantum-secure key exchange in TLS 1.3"
    - url: "https://developer.apple.com/videos/play/wwdc2025/314/"
      title: "Get ahead with quantum-secure cryptography - WWDC25 - Videos - Apple Developer"
      published: null
      accessed: "2026-12-03"
      quote: "Safari, Weather, and Maps, are also rolling out support for quantum-secure encryption in TLS."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The release’s TLS signature selection and matching credentials were not established."
  sources: []
summary: "Check the underlying OS when Safari and macOS carry different version numbers."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "support.apple.com"
statements:
  - url: "https://support.apple.com/en-us/122756"
    title: "Prepare your network for quantum-secure encryption in TLS - Apple Support"
    publisher: "Apple"
    published: "2026-06-18"
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "In iOS 26, iPadOS 26, macOS Tahoe 26, and visionOS 26, TLS-protected connections will automatically advertise support for hybrid, quantum-secure key exchange in TLS 1.3."
---

Check the underlying OS when Safari and macOS carry different version numbers.

## Official statements

- [Prepare your network for quantum-secure encryption in TLS - Apple Support](<https://support.apple.com/en-us/122756>) · 2026-06-18
