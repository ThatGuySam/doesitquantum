---
schema_version: 1
id: "macos-26"
name: "macOS 26"
kind: "os"
ecosystem: "os"
vendor: "Apple"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "26"
  algorithm: "X25519MLKEM768"
  note: "inherits from: network-framework >= 26 for system TLS clients. The initial macOS 26 release ships OpenSSH 10.0p2 (ML-KEM preferred upstream)."
  sources:
    - url: "https://support.apple.com/en-us/122756"
      title: "Prepare your network for quantum-secure encryption in TLS - Apple Support"
      published: null
      accessed: "2026-12-03"
      quote: "TLS-protected connections will automatically advertise support for hybrid, quantum-secure key exchange in TLS 1.3"
    - url: "https://raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-354.0.3/openssh/version.h"
      title: "raw.githubusercontent.com/apple-oss-distributions/OpenSSH/OpenSSH-354.0.3/openssh/version.h"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSH_10.0\""
    - url: "https://raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-260/release.json"
      title: "raw.githubusercontent.com/apple-oss-distributions/distribution-macOS/macos-260/release.json"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSH-354.0.3"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "TLS certificate authentication is unverified; CryptoKit separately exposes ML-DSA-65 and ML-DSA-87."
  sources:
    - url: "https://help.apple.com/pdf/security/en_US/apple-platform-security-guide.pdf"
      title: "Apple Platform Security · Quantum-secure cryptography on Apple devices"
      published: null
      accessed: "2026-12-03"
      quote: "developers can use ML-DSA-65 and ML-DSA-87."
summary: "Check system TLS separately from iMessage PQ3 and third-party TLS stacks."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "support.apple.com"
  - "developer.apple.com"
statements:
  - url: "https://support.apple.com/en-us/122756"
    title: "Prepare your network for quantum-secure encryption in TLS - Apple Support"
    publisher: "Apple"
    published: "2026-06-18"
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "In iOS 26, iPadOS 26, macOS Tahoe 26, and visionOS 26, TLS-protected connections will automatically advertise support for hybrid, quantum-secure key exchange in TLS 1.3."
  - url: "https://developer.apple.com/videos/play/wwdc2025/314/"
    title: "Get ahead with quantum-secure cryptography"
    published: null
    accessed: "2026-12-03"
    quote: "CryptoKit now also supports ML-DSA as a signature API."
    publisher: "Apple"
    kind: "documentation"
---

Check system TLS separately from iMessage PQ3 and third-party TLS stacks.

## Official statements

- [Prepare your network for quantum-secure encryption in TLS - Apple Support](<https://support.apple.com/en-us/122756>) · 2026-06-18
- [Get ahead with quantum-secure cryptography](<https://developer.apple.com/videos/play/wwdc2025/314/>) · read 2026-12-03
