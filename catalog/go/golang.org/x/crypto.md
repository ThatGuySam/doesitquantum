---
schema_version: 1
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
  since_version: "v0.58.0"
  algorithm: "ssh-mldsa-44, ssh-mldsa-65 and ssh-mldsa-87"
  note: "The SSH subpackage supports ML-DSA with explicitly provisioned credentials on Go 1.27 or later. The default preferences put classical keys first."
  sources:
    - url: "https://github.com/golang/crypto/commit/4465db3225a5d7b6f86e015ad0a10ab81342aca1"
      title: "ssh: add the ML-DSA public key algorithms"
      published: "2026-09-29"
      accessed: "2026-12-03"
      quote: "They require Go 1.27 and come last in the preference lists,"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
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
---

Check the recorded algorithm, minimum version and provider for the feature you use.

## Official statements

- [Go x/crypto SSH package documentation](<https://pkg.go.dev/golang.org/x/crypto/ssh>) · read 2026-12-03
