---
schema_version: 3
description: The kin-openapi library reads and validates OpenAPI documents in Go.
description_source: https://raw.githubusercontent.com/getkin/kin-openapi/v0.154.0/README.md
latest_known_version: v0.154.0
latest_known_version_source: https://proxy.golang.org/github.com/getkin/kin-openapi/@latest
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-28
applicability:
  value: applicable
  reason_code: direct
  reason: The loader can fetch an OpenAPI document from a remote URL over HTTP or HTTPS.
aliases: []
registry: go/github.com/getkin/kin-openapi
id: github.com/getkin/kin-openapi
name: github.com/getkin/kin-openapi
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The default reader uses Go’s HTTP client for remote documents. The application selects the Go build and transport.
  sources:
    - url: https://raw.githubusercontent.com/getkin/kin-openapi/v0.154.0/openapi3/loader_uri_reader.go
      title: kin-openapi v0.154.0 default URI reader
      published: null
      accessed: 2026-12-28
      quote: var DefaultReadFromURI = URIMapCache(ReadFromURIs(ReadFromHTTP(http.DefaultClient), ReadFromFile))
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The remote server certificate and authentication settings are deployment-specific.
  sources:
    - url: https://raw.githubusercontent.com/getkin/kin-openapi/v0.154.0/openapi3/loader_uri_reader.go
      title: kin-openapi v0.154.0 default URI reader
      published: null
      accessed: 2026-12-28
      quote: var DefaultReadFromURI = URIMapCache(ReadFromURIs(ReadFromHTTP(http.DefaultClient), ReadFromFile))
summary: The default URI reader uses Go’s HTTP client. Key exchange and certificate signatures for HTTPS loads remain unknown.
last_verified: 2026-12-28
confidence: unverified
upstream_url: https://github.com/getkin/kin-openapi
dependencies:
  - target: go/github.com/go-openapi/jsonpointer
    constraint: v0.22.5
    usage: runtime
    source: https://proxy.golang.org/github.com/getkin/kin-openapi/@v/v0.154.0.mod
    basis: declared
  - target: go/github.com/gorilla/mux
    constraint: v1.8.0
    usage: runtime
    source: https://proxy.golang.org/github.com/getkin/kin-openapi/@v/v0.154.0.mod
    basis: declared
  - target: go/github.com/santhosh-tekuri/jsonschema/v6
    constraint: v6.0.3
    usage: runtime
    source: https://proxy.golang.org/github.com/getkin/kin-openapi/@v/v0.154.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/github.com/getkin/kin-openapi/@v/v0.154.0.mod
    basis: declared
    phase: build
  - target: go/go.yaml.in/yaml/v4
    constraint: v4.0.0
    usage: runtime
    source: https://proxy.golang.org/github.com/getkin/kin-openapi/@v/v0.154.0.mod
    basis: declared
---

The default URI reader uses Go’s HTTP client. Key exchange and certificate signatures for HTTPS loads remain unknown.

Applications can [supply their own HTTP client](https://raw.githubusercontent.com/getkin/kin-openapi/v0.154.0/openapi3/loader_uri_reader.go) when loading remote documents.
