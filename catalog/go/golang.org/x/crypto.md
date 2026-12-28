---
schema_version: 3
description: This module provides Go packages for common cryptographic operations.
description_source: https://pkg.go.dev/golang.org/x/crypto
latest_known_version: v0.62.0
latest_known_version_source: https://proxy.golang.org/golang.org/x/crypto/@latest
latest_known_version_checked: 2026-12-16
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: go/golang.org/x/crypto
id: "golang.org/x/crypto"
name: "golang.org/x/crypto"
kind: "package"
ecosystem: "go"
vendor: "Go project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "v0.38.0"
  algorithm: "mlkem768x25519-sha256"
  note: "This status is for its ssh subpackage on Go 1.24 or later."
  sources:
    - url: "https://raw.githubusercontent.com/golang/crypto/v0.38.0/ssh/mlkem.go"
      title: "raw.githubusercontent.com · mlkem.go"
      published: null
      accessed: "2026-12-03"
      quote: "mlkem768x25519-sha256"
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "v0.58.0"
  algorithm: "ssh-mldsa-44, ssh-mldsa-65 and ssh-mldsa-87"
  note: "The SSH subpackage supports ML-DSA with explicitly provisioned credentials on Go 1.27 or later. The default preferences put classical keys first."
  sources:
    - url: "https://github.com/golang/crypto/commit/4465db3225a5d7b6f86e015ad0a10ab81342aca1"
      title: "ssh: add the ML-DSA public key algorithms"
      published: "2026-09-29"
      accessed: "2026-12-03"
      quote: "They require Go 1.27 and come last in the preference lists,"
    - url: "https://raw.githubusercontent.com/golang/crypto/v0.62.0/ssh/mldsa_test.go"
      title: "Go SSH ML-DSA signer example"
      published: null
      accessed: "2026-12-28"
      quote: "signer, err := NewSignerFromKey(mldsaTestKey(t, algo))"
summary: "Go 1.27 or later can use an ML-DSA SSH signer. Provision a compatible key and check the peer’s authentication policy separately from key exchange."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "pkg.go.dev"
statements:
  - url: "https://pkg.go.dev/golang.org/x/crypto/ssh"
    title: "Go x/crypto SSH package documentation"
    published: null
    accessed: "2026-12-03"
    quote: "KeyExchangeMLKEM768X25519 is supported from Go 1.24."
    publisher: "Go"
    kind: "documentation"
headline_scope: ssh
scope_sources:
  - url: https://raw.githubusercontent.com/golang/crypto/v0.38.0/ssh/mlkem.go
    title: raw.githubusercontent.com · mlkem.go
    published: null
    accessed: '2026-12-03'
    quote: mlkem768x25519-sha256
    id: key-exchange-1
  - url: https://github.com/golang/crypto/commit/4465db3225a5d7b6f86e015ad0a10ab81342aca1
    title: 'ssh: add the ML-DSA public key algorithms'
    published: '2026-09-29'
    accessed: '2026-12-03'
    quote: They require Go 1.27 and come last in the preference lists,
    id: signatures-1
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/golang/crypto/v0.62.0/ssh/mldsa_test.go"
    title: "Go SSH ML-DSA signer example"
    published: null
    accessed: "2026-12-28"
    quote: "signer, err := NewSignerFromKey(mldsaTestKey(t, algo))"
scopes:
  - id: ssh
    label: x/crypto SSH transport
    operation: ssh
    plane: data
    applies_when: The module’s ssh subpackage on Go 1.24 or later, with the compatible SSH key exchange enabled.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: This status is for its ssh subpackage on Go 1.24 or later.
        basis: primary
        since_version: v0.38.0
        algorithm: mlkem768x25519-sha256
        source_refs:
          - key-exchange-1
      - role: client
        capability: signatures
        status: pq-opt-in
        note: The SSH subpackage supports ML-DSA with explicitly provisioned credentials on Go 1.27 or later. The default preferences put classical keys first.
        basis: primary
        since_version: v0.58.0
        algorithm: ssh-mldsa-44, ssh-mldsa-65 and ssh-mldsa-87
        source_refs:
          - signatures-1
          - signatures-setup
      - role: server
        capability: key_exchange
        status: pq-default
        note: This status is for its ssh subpackage on Go 1.24 or later.
        basis: primary
        since_version: v0.38.0
        algorithm: mlkem768x25519-sha256
        source_refs:
          - key-exchange-1
      - role: server
        capability: signatures
        status: pq-opt-in
        note: The SSH subpackage supports ML-DSA with explicitly provisioned credentials on Go 1.27 or later. The default preferences put classical keys first.
        basis: primary
        since_version: v0.58.0
        algorithm: ssh-mldsa-44, ssh-mldsa-65 and ssh-mldsa-87
        source_refs:
          - signatures-1
          - signatures-setup
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: ssh
        target: go/golang.org/x/crypto/ssh
        version_constraint: Module release with the hybrid group
        applies_when: The module’s ssh subpackage on Go 1.24 or later, with the compatible SSH key exchange enabled.
        feature: The module’s SSH handshake implementation
        source_refs:
          - key-exchange-1
        selection: selected
        evaluation:
          status: unresolved
          note: The SSH subpackage supplies the operation. Other x/crypto packages have separate scopes.
dependencies:
  - target: go/golang.org/x/net
    constraint: v0.65.0
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/crypto/@v/v0.62.0.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.51.0
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/crypto/@v/v0.62.0.mod
    basis: declared
  - target: go/golang.org/x/term
    constraint: v0.49.0
    usage: runtime
    source: https://proxy.golang.org/golang.org/x/crypto/@v/v0.62.0.mod
    basis: declared
---

Go 1.27 or later can use an ML-DSA SSH signer. Provision a compatible key and check the peer’s authentication policy separately from key exchange.

## Official statements

- [Go x/crypto SSH package documentation](<https://pkg.go.dev/golang.org/x/crypto/ssh>) · read 2026-12-03
