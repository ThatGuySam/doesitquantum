---
schema_version: 3
description: Package memguard implements a secure software enclave for the storage of sensitive information in memory.
description_source: https://pkg.go.dev/github.com/awnumar/memguard
latest_known_version: v0.23.0
latest_known_version_source: https://proxy.golang.org/github.com/awnumar/memguard/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: symmetric-or-hash-only
  reason: The enclave uses symmetric authenticated encryption for sensitive data held in memory.
aliases: []
registry: go/github.com/awnumar/memguard
dependencies:
  - target: go/github.com/awnumar/memcall
    constraint: v0.4.0
    usage: runtime
    source: https://proxy.golang.org/github.com/awnumar/memguard/@v/v0.23.0.mod
    basis: declared
  - target: go/golang.org/x/crypto
    constraint: v0.41.0
    usage: runtime
    source: https://proxy.golang.org/github.com/awnumar/memguard/@v/v0.23.0.mod
    basis: declared
    relationship: context
    scope: Memguard uses secretbox for symmetric encryption and BLAKE2b for hashing data in memory.
  - target: go/golang.org/x/sys
    constraint: v0.35.0
    usage: runtime
    source: https://proxy.golang.org/github.com/awnumar/memguard/@v/v0.23.0.mod
    basis: declared
  - target: go/lukechampine.com/frand
    constraint: v1.5.1
    usage: runtime
    source: https://proxy.golang.org/github.com/awnumar/memguard/@v/v0.23.0.mod
    basis: declared
id: "github.com/awnumar/memguard"
name: "github.com/awnumar/memguard"
kind: "package"
ecosystem: "go"
vendor: "awnumar"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/awnumar/memguard
      title: awnumar/memguard repository description
      published: null
      accessed: 2026-12-03
      quote: Software sandbox for storage of sensitive information in memory.
    - url: https://raw.githubusercontent.com/awnumar/memguard/v0.23.0/README.md
      title: go/github.com/awnumar/memguard · upstream operation
      published: null
      accessed: 2026-12-10
      quote: Sensitive data is encrypted and authenticated in memory with XSalsa20Poly1305.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/awnumar/memguard
      title: awnumar/memguard repository description
      published: null
      accessed: 2026-12-03
      quote: Software sandbox for storage of sensitive information in memory.
    - url: https://raw.githubusercontent.com/awnumar/memguard/v0.23.0/README.md
      title: go/github.com/awnumar/memguard · upstream operation
      published: null
      accessed: 2026-12-10
      quote: Sensitive data is encrypted and authenticated in memory with XSalsa20Poly1305.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
