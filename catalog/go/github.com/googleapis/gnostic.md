---
schema_version: 3
description: Gnostic is a tool for building better REST APIs through knowledge.
description_source: https://packages.ecosyste.ms/api/v1/registries/proxy.golang.org/packages?sort=dependent_packages_count&order=desc&per_page=100&page=2
latest_known_version: v0.5.5
latest_known_version_source: https://proxy.golang.org/github.com/googleapis/gnostic/@v/v0.5.5.mod
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The tool can load remote OpenAPI references while compiling specifications.
aliases: []
registry: go/github.com/googleapis/gnostic
id: github.com/googleapis/gnostic
name: github.com/googleapis/gnostic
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
upstream_url: https://github.com/googleapis/gnostic
dependencies:
  - target: go/github.com/davecgh/go-spew
    constraint: v1.1.1
    usage: runtime
    source: https://proxy.golang.org/github.com/googleapis/gnostic/@v/v0.5.5.mod
    basis: declared
  - target: go/github.com/docopt/docopt-go
    constraint: v0.0.0-20180111231733-ee0de3bc6815
    usage: runtime
    source: https://proxy.golang.org/github.com/googleapis/gnostic/@v/v0.5.5.mod
    basis: declared
  - target: go/github.com/golang/protobuf
    constraint: v1.5.2
    usage: runtime
    source: https://proxy.golang.org/github.com/googleapis/gnostic/@v/v0.5.5.mod
    basis: declared
  - target: go/github.com/stoewer/go-strcase
    constraint: v1.2.0
    usage: runtime
    source: https://proxy.golang.org/github.com/googleapis/gnostic/@v/v0.5.5.mod
    basis: declared
  - target: go/google.golang.org/genproto
    constraint: v0.0.0-20201019141844-1ed22bb0c154
    usage: runtime
    source: https://proxy.golang.org/github.com/googleapis/gnostic/@v/v0.5.5.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.26.0
    usage: runtime
    source: https://proxy.golang.org/github.com/googleapis/gnostic/@v/v0.5.5.mod
    basis: declared
  - target: go/gopkg.in/check.v1
    constraint: v1.0.0-20190902080502-41f04d3bba15
    usage: runtime
    source: https://proxy.golang.org/github.com/googleapis/gnostic/@v/v0.5.5.mod
    basis: declared
  - target: go/gopkg.in/yaml.v3
    constraint: v3.0.0-20200615113413-eeeca48fe776
    usage: runtime
    source: https://proxy.golang.org/github.com/googleapis/gnostic/@v/v0.5.5.mod
    basis: declared
---

The tool can load remote OpenAPI references while compiling specifications.
