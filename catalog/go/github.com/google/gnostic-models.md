---
schema_version: 3
description: Gnostic Models provides protocol buffer models and Go libraries for API descriptions.
description_source: https://raw.githubusercontent.com/google/gnostic-models/6b5a540b013446eec99bb403985600145750093a/README.md
latest_known_version: v0.7.3
latest_known_version_source: https://proxy.golang.org/github.com/google/gnostic-models/@latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The compiler package can fetch remote documents using the Go HTTP client.
aliases: []
registry: go/github.com/google/gnostic-models
id: github.com/google/gnostic-models
name: github.com/google/gnostic-models
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: HTTPS requests use Go’s HTTP client. The Go build and remote server determine the negotiated group.
  sources:
    - url: https://raw.githubusercontent.com/google/gnostic-models/6b5a540b013446eec99bb403985600145750093a/README.md
      title: github.com/google/gnostic-models v0.7.3 README
      published: null
      accessed: 2026-12-28
      quote: |-
        This repository contains Protocol Buffer models and associated libraries
        for working with API description formats supported by
        [gnostic](https://github.com/google/gnostic).
    - url: https://raw.githubusercontent.com/google/gnostic-models/6b5a540b013446eec99bb403985600145750093a/compiler/reader.go
      title: github.com/google/gnostic-models v0.7.3 compiler/reader.go
      published: null
      accessed: 2026-12-29
      quote: FetchFile gets a specified file from the local filesystem or a remote location.
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The remote host controls the certificate chain presented when the compiler retrieves an HTTPS document.
  sources:
    - url: https://raw.githubusercontent.com/google/gnostic-models/6b5a540b013446eec99bb403985600145750093a/README.md
      title: github.com/google/gnostic-models v0.7.3 README
      published: null
      accessed: 2026-12-28
      quote: |-
        This repository contains Protocol Buffer models and associated libraries
        for working with API description formats supported by
        [gnostic](https://github.com/google/gnostic).
    - url: https://raw.githubusercontent.com/google/gnostic-models/6b5a540b013446eec99bb403985600145750093a/compiler/reader.go
      title: github.com/google/gnostic-models v0.7.3 compiler/reader.go
      published: null
      accessed: 2026-12-29
      quote: FetchFile gets a specified file from the local filesystem or a remote location.
summary: The compiler can load remote files. Key exchange and certificate signatures for HTTPS requests remain unknown.
last_verified: 2026-12-29
confidence: unverified
upstream_url: https://github.com/google/gnostic-models
dependencies:
  - target: go/go.yaml.in/yaml/v3
    constraint: v3.0.6
    usage: runtime
    source: https://proxy.golang.org/github.com/google/gnostic-models/@v/v0.7.3.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.36.12
    usage: runtime
    source: https://proxy.golang.org/github.com/google/gnostic-models/@v/v0.7.3.mod
    basis: declared
---

The compiler can load remote files. Key exchange and certificate signatures for HTTPS requests remain unknown.

The [compiler reader](https://raw.githubusercontent.com/google/gnostic-models/6b5a540b013446eec99bb403985600145750093a/compiler/reader.go) calls `http.Get(fileurl)` for remote documents. This entry covers the models module and its compiler helpers. The Gnostic command has its own entry.
