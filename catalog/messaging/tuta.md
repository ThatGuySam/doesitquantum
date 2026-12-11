---
schema_version: 3
description: Tuta Mail is an encrypted email service.
description_source: https://tuta.com/blog/post-quantum-cryptography
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "tuta"
name: "Tuta Mail"
kind: "app"
ecosystem: "messaging"
vendor: "Tuta"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: pq-default
  since_version: null
  algorithm: TutaCrypt (X25519 + Kyber-1024)
  note: Current clients automatically use TutaCrypt for new end-to-end encrypted mail between Tuta accounts. The dates refer to account rollout. Earlier mail can still use legacy keys. Earlier catalog scope and release details include March 2024 (new accounts) / March 2026 (all accounts).
  sources:
    - url: https://tuta.com/blog/post-quantum-cryptography
      title: Tuta Offers Post Quantum Cryptography For Email
      published: 2026-08-26
      accessed: 2026-12-03
      quote: as of March 2026 all Tuta accounts are protected with post-quantum encryption.
    - url: https://tuta.com/encryption
      title: Tuta encryption
      published: null
      accessed: 2026-12-09
      quote: When both parties use Tuta, all emails are automatically end-to-end encrypted (asymmetric encryption).
    - url: https://tuta.com/documents/tuta-crypt-spec.pdf
      title: TutaCrypt Protocol Specification 1.0
      published: 2024-03-11
      accessed: 2026-12-03
      quote: an Elliptic-Curve-Diffie-Hellmann key exchange (x25519) to agree on a shared secret.
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "Ed25519 (public encryption key signatures)"
  note: "Tuta signs public encryption keys with classical Ed25519. The mail protocol uses classical X25519 identity keys for sender authentication."
  sources:
    - url: "https://github.com/tutao/tutanota/blob/master/src/platform-kit/base/base-crypto/PublicKeySignatureFacade.ts"
      title: "Tuta public encryption key signature implementation"
      published: null
      accessed: "2026-12-03"
      quote: "this.ed25519Facade.sign(privateIdentityKey.object, encodedKeyPairForSigning)"
    - url: "https://tuta.com/documents/tuta-crypt-spec.pdf"
      title: "TutaCrypt Protocol Specification 1.0"
      published: "2024-03-11"
      accessed: "2026-12-03"
      quote: "authentication in the protocol is only based on the ECDH between static identity keys."
summary: "Tuta Mail uses TutaCrypt by default for new mail between Tuta accounts."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "tuta.com"
statements:
  - url: "https://tuta.com/blog/post-quantum-cryptography"
    title: "Tuta Offers Post Quantum Cryptography For Email | Tuta"
    publisher: "Tuta"
    published: "2026-08-26"
    accessed: "2026-12-03"
    kind: "status"
    quote: "Tuta Mail enables TutaCrypt, a protocol to exchange messages using quantum-safe encryption, for all users after two years of continuous roll-out."
headline_scope: messaging
scope_sources:
  - url: https://tuta.com/blog/post-quantum-cryptography
    title: Tuta Offers Post Quantum Cryptography For Email
    published: 2026-08-26
    accessed: 2026-12-03
    quote: as of March 2026 all Tuta accounts are protected with post-quantum encryption.
    id: key-exchange-1
  - url: https://tuta.com/encryption
    title: Tuta encryption
    published: null
    accessed: 2026-12-09
    quote: When both parties use Tuta, all emails are automatically end-to-end encrypted (asymmetric encryption).
    id: key-exchange-2
  - url: https://tuta.com/documents/tuta-crypt-spec.pdf
    title: TutaCrypt Protocol Specification 1.0
    published: 2024-03-11
    accessed: 2026-12-03
    quote: an Elliptic-Curve-Diffie-Hellmann key exchange (x25519) to agree on a shared secret.
    id: key-exchange-3
  - url: https://github.com/tutao/tutanota/blob/master/src/platform-kit/base/base-crypto/PublicKeySignatureFacade.ts
    title: Tuta public encryption key signature implementation
    published: null
    accessed: 2026-12-03
    quote: this.ed25519Facade.sign(privateIdentityKey.object, encodedKeyPairForSigning)
    id: signatures-1
  - url: https://tuta.com/documents/tuta-crypt-spec.pdf
    title: TutaCrypt Protocol Specification 1.0
    published: 2024-03-11
    accessed: 2026-12-03
    quote: authentication in the protocol is only based on the ECDH between static identity keys.
    id: signatures-2
scopes:
  - id: messaging
    label: Tuta-to-Tuta message encryption
    operation: messaging
    plane: data
    applies_when: Mail encrypted between Tuta accounts using the documented TutaCrypt rollout. External mail has a separate scope.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - signatures-1
      - signatures-2
    claims:
      - role: peer
        capability: key_exchange
        status: pq-default
        note: Current clients automatically use TutaCrypt for new end-to-end encrypted mail between Tuta accounts. The dates refer to account rollout. Earlier mail can still use legacy keys.
        basis: primary
        since_version: March 2024 (new accounts) / March 2026 (all accounts)
        algorithm: TutaCrypt (X25519 + Kyber-1024)
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
      - role: peer
        capability: signatures
        status: not-pq
        note: Tuta signs public encryption keys with classical Ed25519. The mail protocol uses classical X25519 identity keys for sender authentication.
        basis: primary
        since_version: null
        algorithm: Ed25519 (public encryption key signatures)
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: standard/x25519
    constraint: Classical component of the TutaCrypt hybrid exchange.
    usage: possible
    basis: declared
    relationship: component
    scope: Classical component of the TutaCrypt hybrid exchange.
    source: https://tuta.com/blog/post-quantum-cryptography
---

Tuta Mail uses TutaCrypt by default for new mail between Tuta accounts.

Tuta advises using its latest client and documents the rollout by account date. Ordinary external mail uses SMTP. Encrypted mail to an external recipient requires a shared password and uses a separate symmetric encryption flow.

## Official statements

- [Tuta Offers Post Quantum Cryptography For Email &#124; Tuta](<https://tuta.com/blog/post-quantum-cryptography>) · 2026-08-26
