---
schema_version: 3
description: Gomega is the Ginkgo BDD-style testing framework's preferred matcher library.
description_source: https://pkg.go.dev/github.com/onsi/gomega
latest_known_version: v1.47.3
latest_known_version_source: https://proxy.golang.org/github.com/onsi/gomega/@latest
latest_known_version_checked: 2026-12-23
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: A documented dependency provides network or public-key operations.
aliases: []
registry: go/github.com/onsi/gomega
dependencies:
  - target: go/github.com/google/go-cmp
    constraint: v0.7.0
    usage: runtime
    source: https://proxy.golang.org/github.com/onsi/gomega/@v/v1.47.3.mod
    basis: declared
  - target: go/go.yaml.in/yaml/v3
    constraint: v3.0.6
    usage: runtime
    source: https://proxy.golang.org/github.com/onsi/gomega/@v/v1.47.3.mod
    basis: declared
  - target: go/golang.org/x/net
    constraint: v0.65.0
    usage: runtime
    source: https://proxy.golang.org/github.com/onsi/gomega/@v/v1.47.3.mod
    basis: declared
  - target: go/google.golang.org/protobuf
    constraint: v1.36.12
    usage: runtime
    source: https://proxy.golang.org/github.com/onsi/gomega/@v/v1.47.3.mod
    basis: declared
id: "github.com/onsi/gomega"
name: "github.com/onsi/gomega"
kind: "package"
ecosystem: "go"
vendor: "onsi"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/onsi/gomega"
      title: "onsi/gomega repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Ginkgo's Preferred Matcher Library"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/onsi/gomega"
      title: "onsi/gomega repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Ginkgo's Preferred Matcher Library"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-23"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.

The [Go module registry](https://proxy.golang.org/github.com/onsi/gomega/@latest), accessed 2026-12-23, lists `"Version":"v1.47.3"`.
