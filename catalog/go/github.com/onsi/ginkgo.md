---
schema_version: 3
description: Ginkgo is a BDD-style testing framework for Golang.
description_source: https://pkg.go.dev/github.com/onsi/ginkgo
latest_known_version: v1.16.5
latest_known_version_source: https://proxy.golang.org/github.com/onsi/ginkgo/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: A documented dependency provides network or public-key operations.
aliases: []
registry: go/github.com/onsi/ginkgo
dependencies:
  - target: go/github.com/go-task/slim-sprig
    constraint: v0.0.0-20210107165309-348f09dbbbc0
    usage: possible
    source: https://proxy.golang.org/github.com/onsi/ginkgo/@v/v1.16.5.mod
  - target: go/github.com/nxadm/tail
    constraint: v1.4.8
    usage: possible
    source: https://proxy.golang.org/github.com/onsi/ginkgo/@v/v1.16.5.mod
  - target: go/github.com/onsi/gomega
    constraint: v1.10.1
    usage: possible
    source: https://proxy.golang.org/github.com/onsi/ginkgo/@v/v1.16.5.mod
  - target: go/golang.org/x/sys
    constraint: v0.0.0-20210112080510-489259a85091
    usage: possible
    source: https://proxy.golang.org/github.com/onsi/ginkgo/@v/v1.16.5.mod
  - target: go/golang.org/x/tools
    constraint: v0.0.0-20201224043029-2b0845dc783e
    usage: possible
    source: https://proxy.golang.org/github.com/onsi/ginkgo/@v/v1.16.5.mod
id: "github.com/onsi/ginkgo"
name: "github.com/onsi/ginkgo"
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
    - url: "https://github.com/onsi/ginkgo"
      title: "onsi/ginkgo repository description"
      published: null
      accessed: "2026-12-03"
      quote: "A Modern Testing Framework for Go"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/onsi/ginkgo"
      title: "onsi/ginkgo repository description"
      published: null
      accessed: "2026-12-03"
      quote: "A Modern Testing Framework for Go"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
