---
schema_version: 3
description: This Go package processes private keys in PKCS#8 format.
description_source: https://raw.githubusercontent.com/youmark/pkcs8/a2c0da244d782506f23dd28c916a6efc2b33f9d6/README.md
latest_known_version: v0.0.0-20261229062344-9cfb1fd311db
latest_known_version_source: https://proxy.golang.org/github.com/youmark/pkcs8/@latest
latest_known_version_checked: 2026-12-30
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: A documented dependency provides network or public-key operations.
aliases: []
registry: go/github.com/youmark/pkcs8
dependencies:
  - target: go/golang.org/x/crypto
    constraint: v0.22.0
    usage: runtime
    source: https://proxy.golang.org/github.com/youmark/pkcs8/@v/v0.0.0-20240726163527-a2c0da244d78.mod
    basis: declared
id: "github.com/youmark/pkcs8"
name: "github.com/youmark/pkcs8"
kind: "package"
ecosystem: "go"
vendor: "youmark"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/youmark/pkcs8"
      title: "youmark/pkcs8 repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Go package implementing functions to parse and convert private keys in PKCS#8 format, as defined in RFC5208 and RFC5958"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/youmark/pkcs8"
      title: "youmark/pkcs8 repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Go package implementing functions to parse and convert private keys in PKCS#8 format, as defined in RFC5208 and RFC5958"
summary: "Parses and serializes key material in PKCS#8 format."
last_verified: "2026-12-03"
confidence: "primary"
---

Parses and serializes key material in PKCS#8 format.
