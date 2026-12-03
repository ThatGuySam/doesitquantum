---
schema_version: 1
id: "macos-13"
name: "macOS 13"
kind: "os"
ecosystem: "os"
vendor: "Apple"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "inherits from: network-framework for system TLS; Apple places the system default in 26; earlier opt-in availability is unverified. The initial macOS 13 release ships OpenSSH 9.0p1 (sntrup761 preferred upstream)."
  sources:
    - url: "https://raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-281.40.2/openssh/version.h"
      title: "raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-281.40.2/openssh/version.h"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSH_9.0\""
    - url: "https://raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-130/release.json"
      title: "raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-130/release.json"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSH-281.40.2"
    - url: "https://developer.apple.com/videos/play/wwdc2025/314/"
      title: "Get ahead with quantum-secure cryptography - WWDC25 - Videos - Apple Developer"
      published: null
      accessed: "2026-12-03"
      quote: "Starting in iOS 26, quantum-secure encryption in TLS is enabled by default on Apple operating systems"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Default TLS certificate authentication for this OS release was not established."
  sources: []
summary: "Check system TLS separately from iMessage PQ3 and third-party TLS stacks."
last_verified: "2026-12-03"
confidence: "unverified"
---

Check system TLS separately from iMessage PQ3 and third-party TLS stacks.
