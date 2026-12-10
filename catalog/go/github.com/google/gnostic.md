---
schema_version: 3
description: Gnostic is a tool for building better REST APIs through knowledge.
description_source: https://packages.ecosyste.ms/api/v1/registries/proxy.golang.org/packages?sort=dependent_packages_count&order=desc&per_page=100&page=2
latest_known_version: v0.7.1
latest_known_version_source: https://proxy.golang.org/github.com/google/gnostic/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The tool can load remote OpenAPI references while compiling specifications.
aliases: []
registry: go/github.com/google/gnostic
id: github.com/google/gnostic
name: github.com/google/gnostic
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
summary: The tool can load remote OpenAPI references while compiling specifications.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/google/gnostic
dependencies:
  - target: go/github.com/docopt/docopt-go
    constraint: v0.0.0-20180111231733-ee0de3bc6815
    usage: runtime
    source: https://proxy.golang.org/github.com/google/gnostic/@v/v0.7.1.mod
    basis: declared
  - target: go/github.com/flowstack/go-jsonschema
    constraint: v0.1.1
    usage: runtime
    source: https://proxy.golang.org/github.com/google/gnostic/@v/v0.7.1.mod
    basis: declared
  - target: go/github.com/golang/protobuf
    constraint: v1.5.4
    usage: runtime
    source: https://proxy.golang.org/github.com/google/gnostic/@v/v0.7.1.mod
    basis: declared
  - target: go/github.com/google/gnostic-models
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/github.com/google/gnostic/@v/v0.7.1.mod
    basis: declared
  - target: go/github.com/google/go-cmp
    constraint: v0.6.0
    usage: runtime
    source: https://proxy.golang.org/github.com/google/gnostic/@v/v0.7.1.mod
    basis: declared
  - target: go/github.com/stoewer/go-strcase
    constraint: v1.3.1
    usage: runtime
    source: https://proxy.golang.org/github.com/google/gnostic/@v/v0.7.1.mod
    basis: declared
  - target: go/go.yaml.in/yaml/v3
    constraint: v3.0.4
    usage: runtime
    source: https://proxy.golang.org/github.com/google/gnostic/@v/v0.7.1.mod
    basis: declared
  - target: go/golang.org/x/tools
    constraint: v0.36.0
    usage: runtime
    source: https://proxy.golang.org/github.com/google/gnostic/@v/v0.7.1.mod
    basis: declared
  - target: go/google.golang.org/genproto/googleapis/api
    constraint: v0.0.0-20250811160224-6b04f9b4fc78
    usage: runtime
    source: https://proxy.golang.org/github.com/google/gnostic/@v/v0.7.1.mod
    basis: declared
  - target: go/google.golang.org/genproto/googleapis/rpc
    constraint: v0.0.0-20250811160224-6b04f9b4fc78
    usage: runtime
    source: https://proxy.golang.org/github.com/google/gnostic/@v/v0.7.1.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.36.7
    usage: runtime
    source: https://proxy.golang.org/github.com/google/gnostic/@v/v0.7.1.mod
    basis: declared
---

The tool can load remote OpenAPI references while compiling specifications.
