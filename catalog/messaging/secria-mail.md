---
schema_version: 1
id: "secria-mail"
name: "Secria Mail"
kind: "app"
ecosystem: "messaging"
vendor: "Secria"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "ML-KEM-1024 + X25519"
  note: "The rating covers encryption of the mailbox copy. Ordinary delivery to another email provider has a separate transport path."
  sources:
    - url: "https://secria.me/post-quantum-email/"
      title: "Post-quantum email, on by default on every plan"
      published: null
      accessed: "2026-12-03"
      quote: "Secria Mail seals every message in your mailbox with ML-KEM-1024 and X25519 on every plan, including free."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The cited documentation establishes key exchange. Evidence for post-quantum signatures is insufficient."
  sources: []
summary: "Secria reports that its apps seal stored mailbox messages with hybrid key exchange on every plan, including the free plan."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "secria.me"
statements:
  - url: "https://secria.me/post-quantum-email/"
    title: "Post-quantum email, on by default"
    publisher: "Secria"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Secria Mail seals every message in your mailbox with ML-KEM-1024 and X25519 on every plan, including free."
  - url: "https://secria.me/whitepaper/mail/"
    title: "Secria Mail protocol white paper"
    published: null
    accessed: "2026-12-03"
    quote: "Message keys are exchanged with hybrid ML-KEM-1024 + X25519 encapsulation, providing defense against harvest-now-decrypt-later attacks."
    publisher: "Secria"
    kind: "documentation"
---

Secria reports that its apps seal stored mailbox messages with hybrid key exchange on every plan, including the free plan.

## Official statements

- [Post-quantum email, on by default](<https://secria.me/post-quantum-email/>) · read 2026-12-03
- [Secria Mail protocol white paper](<https://secria.me/whitepaper/mail/>) · read 2026-12-03
