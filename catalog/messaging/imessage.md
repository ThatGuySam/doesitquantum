---
schema_version: 1
id: "imessage"
name: "iMessage"
kind: "app"
ecosystem: "messaging"
vendor: "Apple"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "iOS 17.4 / iPadOS 17.4 / macOS 14.4 / watchOS 10.4"
  algorithm: "PQ3 (P-256 ECDH + Kyber-1024 at setup; Kyber-768 for periodic rekeying)"
  note: "PQ3 runs automatically for compatible iMessage device pairs. Full coverage requires PQ3 support on each device that sends or receives a copy, including the sender’s other registered devices."
  sources:
    - url: "https://help.apple.com/pdf/security/en_US/apple-platform-security-guide.pdf#page=87"
      title: "Apple Platform Security – Quantum-secure cryptography"
      published: null
      accessed: "2026-12-03"
      quote: "Apple deployed iMessage PQ3 in iOS 17.4, iPadOS 17.4, macOS 14.4, and watchOS 10.4"
    - url: "https://security.apple.com/blog/imessage-pq3/"
      title: "iMessage with PQ3"
      published: "2024-02-21"
      accessed: "2026-12-03"
      quote: "pair-wise sessions established between the sending device and each receiving device"
    - url: "https://support.apple.com/en-gb/105087"
      title: "If your iPhone messages are green"
      published: "2026-06-24"
      accessed: "2026-12-03"
      quote: "RCS or MMS/SMS instead of iMessage"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "ECDSA P-256"
  note: "Device authentication keys sign prekey bundles and individual messages. Contact Key Verification account keys also use classical cryptography."
  sources:
    - url: "https://security.apple.com/blog/imessage-pq3/"
      title: "iMessage with PQ3"
      published: "2024-02-21"
      accessed: "2026-12-03"
      quote: "Each message is individually signed with ECDSA"
summary: "Compatible iMessage device pairs use PQ3 for initial key establishment and periodic rekeying."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "security.apple.com"
statements:
  - url: "https://security.apple.com/blog/imessage-pq3/"
    title: "iMessage with PQ3: The new state of the art in quantum-secure messaging at scale - Apple Security Research"
    publisher: "Apple"
    published: "2024-02-21"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "PQ3 employs a hybrid design that combines Elliptic Curve cryptography with post-quantum encryption both during the initial key establishment and during rekeying."
---

Compatible iMessage device pairs use PQ3 for initial key establishment and periodic rekeying.

PQ3 applies to iMessage sessions. SMS, MMS, RCS, Messages for Business, iCloud backups, and system HTTPS are outside this assessment.

## Official statements

- [iMessage with PQ3: The new state of the art in quantum-secure messaging at scale - Apple Security Research](<https://security.apple.com/blog/imessage-pq3/>) · 2024-02-21
