---
schema_version: 1
id: "age"
name: "age"
kind: "software"
ecosystem: "tool"
vendor: "Filippo Valsorda"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "1.4.0"
  algorithm: "MLKEM768-X25519"
  note: "1.3.0 added post-quantum keys. 1.4.0 makes age-keygen create them by default and warns on older keys. Files encrypted to old X25519 or SSH keys stay classical until re-encrypted."
  sources:
    - url: "https://github.com/FiloSottile/age/releases/tag/v1.4.0"
      title: "age v1.4.0 release notes"
      published: "2026-12-01"
      accessed: "2026-12-03"
      quote: "`age-keygen` now defaults to post-quantum keys. `age` now warns on any use of legacy non-PQ keys."
    - url: "https://age-encryption.org/pq-warning"
      title: "age and post-quantum cryptography"
      published: null
      accessed: "2026-12-03"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: "New keys are post-quantum from 1.4.0. Old keys and the files encrypted to them are not; re-encrypt them."
last_verified: "2026-12-03"
confidence: "primary"
---

New keys are post-quantum from 1.4.0. Old keys and the files encrypted to them are not; re-encrypt them.
