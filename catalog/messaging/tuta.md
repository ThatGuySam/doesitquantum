---
schema_version: 1
id: "tuta"
name: "Tuta Mail"
kind: "app"
ecosystem: "messaging"
vendor: "Tuta"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "March 2024 (new accounts) / March 2026 (all accounts)"
  algorithm: "TutaCrypt (X25519 + Kyber-1024)"
  note: "Current clients automatically use TutaCrypt for new end-to-end encrypted mail between Tuta accounts. The dates refer to account rollout. Earlier mail can still use legacy keys."
  sources:
    - url: "https://tuta.com/blog/post-quantum-cryptography"
      title: "Tuta Offers Post Quantum Cryptography For Email"
      published: "2026-08-26"
      accessed: "2026-12-03"
      quote: "as of March 2026 all Tuta accounts are protected with post-quantum encryption."
    - url: "https://tuta.com/support/security"
      title: "Tuta Support: Security and Privacy"
      published: null
      accessed: "2026-12-03"
      quote: "When both parties use Tuta, all emails are automatically end-to-end encrypted (asymmetric encryption)."
    - url: "https://tuta.com/documents/tuta-crypt-spec.pdf"
      title: "TutaCrypt Protocol Specification 1.0"
      published: "2024-03-11"
      accessed: "2026-12-03"
      quote: "an Elliptic-Curve-Diffie-Hellmann key exchange (x25519) to agree on a shared secret."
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
last_verified: "2026-12-03"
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
---

Tuta Mail uses TutaCrypt by default for new mail between Tuta accounts.

Tuta advises using its latest client and documents the rollout by account date. Ordinary external mail uses SMTP. Encrypted mail to an external recipient requires a shared password and uses a separate symmetric encryption flow.

## Official statements

- [Tuta Offers Post Quantum Cryptography For Email &#124; Tuta](<https://tuta.com/blog/post-quantum-cryptography>) · 2026-08-26
