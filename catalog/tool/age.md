---
schema_version: 3
description: Age is a command-line tool and Go library for encrypting files.
description_source: https://github.com/FiloSottile/age
latest_known_version: v1.4.0
latest_known_version_source: https://api.github.com/repos/FiloSottile/age/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "age"
name: age CLI
kind: "app"
ecosystem: "tool"
vendor: "age Project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "1.4.0"
  algorithm: "ML-KEM-768 + X25519"
  note: "1.3.0 added opt-in PQ recipients; 1.4.0 defaults new age-keygen identities to PQ while legacy recipients stay classical."
  sources:
    - url: "https://age-encryption.org/pq-warning"
      title: "age and post-quantum cryptography"
      published: null
      accessed: "2026-12-03"
      quote: "age v1.3.0 and rage 0.13.0 introduce support for new post-quantum key types."
    - url: "https://age-encryption.org/pq-warning"
      title: "age and post-quantum cryptography"
      published: null
      accessed: "2026-12-03"
      quote: "change the age-keygen and rage-keygen default to post-quantum keys."
    - url: "https://github.com/C2SP/C2SP/blob/main/age.md"
      title: "C2SP/age.md at main · C2SP/C2SP · GitHub"
      published: null
      accessed: "2026-12-03"
      quote: "MLKEM768-X25519 (i.e. X-Wing) hybrid post-quantum recipient type"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "The core file format encrypts to recipients and authenticates ciphertext with symmetric primitives."
  sources:
    - url: "https://github.com/C2SP/C2SP/blob/main/age.md"
      title: "C2SP/age.md at main · C2SP/C2SP · GitHub"
      published: null
      accessed: "2026-12-03"
      quote: "HMAC-SHA-256"
summary: "Use age-inspect to check existing ciphertext and re-encrypt files for new PQ recipients."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "age-encryption.org"
statements:
  - url: "https://age-encryption.org/pq-warning"
    title: "age and post-quantum cryptography"
    publisher: "age Project"
    published: null
    accessed: "2026-12-03"
    kind: "status"
    quote: "The age v1.4.0 and rage 0.13.0 commands warn about any use of legacy non-PQ keys, and change the age-keygen and rage-keygen default to post-quantum keys."
headline_scope: new-file-identities
scope_sources:
  - id: default-pq-identities
    url: https://age-encryption.org/pq-warning
    title: age and post-quantum cryptography
    quote: change the age-keygen and rage-keygen default to post-quantum keys.
    published: null
    accessed: 2026-12-03
scopes:
  - id: new-file-identities
    label: New file identities
    operation: file-encryption
    plane: at-rest
    applies_when: age-keygen 1.4 creates a new identity, and file encryption uses its matching recipient.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - default-pq-identities
    claims:
      - role: local
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - default-pq-identities
        note: age-keygen 1.4 defaults to post-quantum identities. Existing identities keep their original type.
        since_version: 1.4.0
        algorithm: ML-KEM-768 + X25519
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: standard/x25519
    constraint: Legacy X25519 recipient path, selected by recipient type.
    usage: possible
    basis: declared
    relationship: fallback
    scope: Legacy X25519 recipient path, selected by recipient type.
    source: https://age-encryption.org/pq-warning
---

Use age-inspect to check existing ciphertext and re-encrypt files for new PQ recipients.

## Official statements

- [age and post-quantum cryptography](<https://age-encryption.org/pq-warning>) · read 2026-12-03
