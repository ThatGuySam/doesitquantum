---
schema_version: 3
description: Package spec exposes an object model for OpenAPIv2 specifications (swagger).
description_source: https://packages.ecosyste.ms/api/v1/registries/proxy.golang.org/packages?sort=dependent_packages_count&order=desc&per_page=100&page=2
latest_known_version: v1.0.2
latest_known_version_source: https://proxy.golang.org/github.com/go-openapi/spec/@latest
latest_known_version_checked: 2026-12-09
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
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The OpenAPI resolver can retrieve remote reference documents through its loader.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/go-openapi/spec
dependencies:
  - target: go/github.com/go-openapi/jsonpointer
    constraint: v1.0.3
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/spec/@v/v1.0.2.mod
    basis: declared
  - target: go/github.com/go-openapi/jsonreference
    constraint: v1.0.3
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/spec/@v/v1.0.2.mod
    basis: declared
  - target: go/github.com/go-openapi/swag/conv
    constraint: v0.29.2
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/spec/@v/v1.0.2.mod
    basis: declared
  - target: go/github.com/go-openapi/swag/jsonutils
    constraint: v0.29.2
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/spec/@v/v1.0.2.mod
    basis: declared
  - target: go/github.com/go-openapi/swag/loading
    constraint: v0.29.2
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/spec/@v/v1.0.2.mod
    basis: declared
  - target: go/github.com/go-openapi/swag/stringutils
    constraint: v0.29.2
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/spec/@v/v1.0.2.mod
    basis: declared
  - target: go/github.com/go-openapi/testify/enable/yaml/v2
    constraint: v2.8.1
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/spec/@v/v1.0.2.mod
    basis: declared
  - target: go/github.com/go-openapi/testify/v2
    constraint: v2.8.1
    usage: runtime
    source: https://proxy.golang.org/github.com/go-openapi/spec/@v/v1.0.2.mod
    basis: declared
---

The OpenAPI resolver can retrieve remote reference documents through its loader.
