---
schema_version: 3
description: Package ssh implements an SSH client and server.
description_source: https://pkg.go.dev/golang.org/x/crypto/ssh
latest_known_version: v0.62.0
latest_known_version_source: https://proxy.golang.org/golang.org/x/crypto/@latest
latest_known_version_checked: 2026-12-16
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: go/golang.org/x/crypto/ssh
id: "golang.org/x/crypto/ssh"
name: "golang.org/x/crypto/ssh"
kind: "package"
ecosystem: "go"
vendor: "Go project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "v0.38.0"
  algorithm: "mlkem768x25519-sha256"
  note: "The first tagged SSH implementation requires Go 1.24 or later."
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
  note: "Go 1.27 or later supports ML-DSA with explicitly provisioned credentials. The default preferences put classical keys first."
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
    label: Go SSH client and server transport
    operation: ssh
    plane: data
    applies_when: The tagged Go SSH implementation with the hybrid group enabled and a compatible peer.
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
        note: The first tagged SSH implementation requires Go 1.24 or later.
        basis: primary
        since_version: v0.38.0
        algorithm: mlkem768x25519-sha256
        source_refs:
          - key-exchange-1
      - role: client
        capability: signatures
        status: pq-opt-in
        note: Go 1.27 or later supports ML-DSA with explicitly provisioned credentials. The default preferences put classical keys first.
        basis: primary
        since_version: v0.58.0
        algorithm: ssh-mldsa-44, ssh-mldsa-65 and ssh-mldsa-87
        source_refs:
          - signatures-1
          - signatures-setup
      - role: server
        capability: key_exchange
        status: pq-default
        note: The first tagged SSH implementation requires Go 1.24 or later.
        basis: primary
        since_version: v0.38.0
        algorithm: mlkem768x25519-sha256
        source_refs:
          - key-exchange-1
      - role: server
        capability: signatures
        status: pq-opt-in
        note: Go 1.27 or later supports ML-DSA with explicitly provisioned credentials. The default preferences put classical keys first.
        basis: primary
        since_version: v0.58.0
        algorithm: ssh-mldsa-44, ssh-mldsa-65 and ssh-mldsa-87
        source_refs:
          - signatures-1
          - signatures-setup
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Go 1.27 or later can use an ML-DSA SSH signer. Provision a compatible key and check the peer’s authentication policy separately from key exchange.
