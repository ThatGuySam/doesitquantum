---
schema_version: 3
description: This Go library converts between YAML and Go structs using JSON marshaling rules.
description_source: https://raw.githubusercontent.com/kubernetes-sigs/yaml/v1.6.0/README.md
latest_known_version: v1.6.0
latest_known_version_source: https://proxy.golang.org/sigs.k8s.io/yaml/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package converts between YAML and JSON representations.
aliases: []
registry: go/sigs.k8s.io/yaml
dependencies:
  - target: go/github.com/google/go-cmp
    constraint: v0.5.9
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/yaml/@v/v1.6.0.mod
    basis: declared
  - target: go/go.yaml.in/yaml/v2
    constraint: v2.4.2
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/yaml/@v/v1.6.0.mod
    basis: declared
  - target: go/go.yaml.in/yaml/v3
    constraint: v3.0.3
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/yaml/@v/v1.6.0.mod
    basis: declared
  - target: go/sigs.k8s.io/randfill
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/sigs.k8s.io/yaml/@v/v1.6.0.mod
    basis: declared
id: "sigs.k8s.io/yaml"
name: "sigs.k8s.io/yaml"
kind: "package"
ecosystem: "go"
vendor: "kubernetes-sigs"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/kubernetes-sigs/yaml
      title: kubernetes-sigs/yaml repository description
      published: null
      accessed: 2026-12-03
      quote: A better way to marshal and unmarshal YAML in Golang
    - url: https://pkg.go.dev/sigs.k8s.io/yaml@v1.6.0
      title: Go module v1.6.0 documentation
      published: null
      accessed: 2026-12-10
      quote: this library first converts YAML to JSON using go-yaml
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/kubernetes-sigs/yaml
      title: kubernetes-sigs/yaml repository description
      published: null
      accessed: 2026-12-03
      quote: A better way to marshal and unmarshal YAML in Golang
    - url: https://pkg.go.dev/sigs.k8s.io/yaml@v1.6.0
      title: Go module v1.6.0 documentation
      published: null
      accessed: 2026-12-10
      quote: this library first converts YAML to JSON using go-yaml
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
