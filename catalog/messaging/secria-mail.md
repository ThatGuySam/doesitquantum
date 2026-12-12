---
schema_version: 3
description: Secria Mail is a service for sending and receiving encrypted email.
description_source: https://secria.me/post-quantum-email/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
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
  status: not-applicable
  since_version: null
  algorithm: null
  note: The documented Secria-to-Secria envelope uses AES-GCM tags to authenticate encrypted payloads and Secria enforces sender-address ownership on its servers. The documented format has no message signature. This assessment covers that envelope. SMTP DKIM and TLS certificate authentication are separate operations.
  sources:
    - url: https://secria.me/whitepaper/mail/
      title: Secria Mail whitepaper — threat model
      published: null
      accessed: 2026-12-11
      quote: AES-GCM authentication on key wrapping detects tampering. Secria's servers only send from addresses the account owns
summary: "Secria reports that its apps seal stored mailbox messages with hybrid key exchange on every plan, including the free plan."
last_verified: 2026-12-11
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
headline_scope: storage-encryption
scope_sources:
  - url: https://secria.me/post-quantum-email/
    title: Post-quantum email, on by default on every plan
    published: null
    accessed: 2026-12-03
    quote: Secria Mail seals every message in your mailbox with ML-KEM-1024 and X25519 on every plan, including free.
    id: key-exchange-1
  - id: peer-envelope
    url: https://secria.me/whitepaper/mail/#52-stage-1-per-recipient-key-encapsulation
    title: Secria Mail per-recipient encapsulation
    published: null
    accessed: 2026-12-03
    quote: For each Secria recipient, the sender performs a hybrid key exchange
  - id: incoming-envelope
    url: https://secria.me/whitepaper/mail/#122-receiving-from-non-secria-senders
    title: Secria Mail external incoming mail
    published: null
    accessed: 2026-12-03
    quote: The server generates the ML-KEM ciphertext and X25519 DH shared secret
  - id: search-signatures-1
    url: https://secria.me/whitepaper/mail/
    title: Secria Mail whitepaper — threat model
    published: null
    accessed: 2026-12-11
    quote: AES-GCM authentication on key wrapping detects tampering. Secria's servers only send from addresses the account owns
scopes:
  - id: storage-encryption
    label: Secria-to-Secria message envelopes
    operation: messaging
    plane: data
    applies_when: Secria-to-Secria mail. The sender and recipient apps are the cryptographic peers.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - peer-envelope
      - search-signatures-1
    claims:
      - role: peer
        capability: key_exchange
        status: pq-default
        note: Secria documents hybrid ML-KEM-1024 and X25519 key wrapping for the recipient in the default message envelope.
        source_refs:
          - peer-envelope
          - key-exchange-1
        basis: primary
        since_version: null
        algorithm: ML-KEM-1024 + X25519
      - role: peer
        capability: signatures
        status: not-applicable
        note: The documented Secria-to-Secria envelope uses AES-GCM tags to authenticate encrypted payloads and Secria enforces sender-address ownership on its servers. The documented format has no message signature. This assessment covers that envelope. SMTP DKIM and TLS certificate authentication are separate operations.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: external-mail-storage
    label: Incoming external mail at-rest sealing
    operation: storage-encryption
    plane: at-rest
    applies_when: Incoming external mail after delivery to Secria. The incoming SMTP connection has a separate assessment.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - incoming-envelope
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        note: Secria’s server seals received external messages with the hybrid wrap before storage.
        source_refs:
          - incoming-envelope
        basis: primary
        since_version: null
        algorithm: ML-KEM-1024 + X25519
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: standard/x25519
    constraint: Classical component of hybrid recipient-key wrapping.
    usage: possible
    basis: declared
    relationship: component
    scope: Classical component of hybrid recipient-key wrapping.
    source: https://secria.me/post-quantum-email/
---

Secria reports that its apps seal stored mailbox messages with hybrid key exchange on every plan, including the free plan.

## Official statements

- [Post-quantum email, on by default](<https://secria.me/post-quantum-email/>) · read 2026-12-03
- [Secria Mail protocol white paper](<https://secria.me/whitepaper/mail/>) · read 2026-12-03
