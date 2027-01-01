---
schema_version: 3
description: Package spec exposes an object model for OpenAPIv2 specifications (swagger).
description_source: https://pkg.go.dev/github.com/go-openapi/spec@v1.0.3
latest_known_version: v1.0.6
latest_known_version_source: https://proxy.golang.org/github.com/go-openapi/spec/@latest
latest_known_version_checked: 2027-01-01
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The OpenAPI resolver can retrieve remote reference documents through its loader.
aliases: []
registry: go/github.com/go-openapi/spec
id: github.com/go-openapi/spec
name: github.com/go-openapi/spec
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: "In v1.0.5, PathLoaderWithOptions takes precedence over PathLoader when set. Check the selected loader when resolving remote references."
  sources:
    - url: https://raw.githubusercontent.com/go-openapi/spec/v1.0.5/expander.go
      title: Go OpenAPI v1.0.5 loader selection
      published: null
      accessed: 2027-01-01
      quote: "When set, PathLoaderWithOptions takes precedence over PathLoader."
    - url: https://raw.githubusercontent.com/go-openapi/spec/v1.0.4/expander.go
      title: Go OpenAPI v1.0.4 document expansion
      published: null
      accessed: 2026-12-22
      quote: "PathLoader injects a document loading method."
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The OpenAPI resolver can retrieve remote reference documents through its loader.
last_verified: 2027-01-01
confidence: primary
upstream_url: https://github.com/go-openapi/spec
dependencies:
  - target: go/github.com/go-openapi/jsonpointer
    constraint: v1.0.5
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/spec/@v/v1.0.6.mod
    basis: declared
  - target: go/github.com/go-openapi/jsonreference
    constraint: v1.0.5
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/spec/@v/v1.0.6.mod
    basis: declared
  - target: go/github.com/go-openapi/swag/jsonutils
    constraint: v0.31.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/spec/@v/v1.0.6.mod
    basis: declared
  - target: go/github.com/go-openapi/swag/loading
    constraint: v0.31.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/spec/@v/v1.0.6.mod
    basis: declared
  - target: go/github.com/go-openapi/swag/stringutils
    constraint: v0.31.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/spec/@v/v1.0.6.mod
    basis: declared
  - target: go/github.com/go-openapi/testify/enable/go-yaml/v2
    constraint: v2.9.1
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/spec/@v/v1.0.6.mod
    basis: declared
  - target: go/github.com/go-openapi/testify/v2
    constraint: v2.9.1
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/spec/@v/v1.0.6.mod
    basis: declared
---

The OpenAPI resolver can retrieve remote reference documents through its loader.

The [Go module proxy](https://proxy.golang.org/github.com/go-openapi/spec/@latest) reported `"Version":"v1.0.3"` on 2026-12-14.
