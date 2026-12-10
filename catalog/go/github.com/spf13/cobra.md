---
schema_version: 3
description: Cobra provides a framework for building command-line programs in Go.
description_source: https://pkg.go.dev/github.com/spf13/cobra
latest_known_version: v1.10.2
latest_known_version_source: https://proxy.golang.org/github.com/spf13/cobra/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package parses arguments and defines command trees for applications.
aliases: []
registry: go/github.com/spf13/cobra
dependencies:
  - target: go/github.com/cpuguy83/go-md2man/v2
    constraint: v2.0.6
    usage: runtime
    source: https://proxy.golang.org/github.com/spf13/cobra/@v/v1.10.2.mod
    basis: declared
  - target: go/github.com/inconshreveable/mousetrap
    constraint: v1.1.0
    usage: runtime
    source: https://proxy.golang.org/github.com/spf13/cobra/@v/v1.10.2.mod
    basis: declared
  - target: go/github.com/spf13/pflag
    constraint: v1.0.9
    usage: runtime
    source: https://proxy.golang.org/github.com/spf13/cobra/@v/v1.10.2.mod
    basis: declared
  - target: go/go.yaml.in/yaml/v3
    constraint: v3.0.4
    usage: runtime
    source: https://proxy.golang.org/github.com/spf13/cobra/@v/v1.10.2.mod
    basis: declared
id: "github.com/spf13/cobra"
name: "github.com/spf13/cobra"
kind: "package"
ecosystem: "go"
vendor: "spf13"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/spf13/cobra
      title: spf13/cobra repository description
      published: null
      accessed: 2026-12-03
      quote: A Commander for modern Go CLI interactions
    - url: https://pkg.go.dev/github.com/spf13/cobra@v1.10.2
      title: Go module v1.10.2 documentation
      published: null
      accessed: 2026-12-10
      quote: Package cobra is a commander providing a simple interface to create powerful modern CLI interfaces.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/spf13/cobra
      title: spf13/cobra repository description
      published: null
      accessed: 2026-12-03
      quote: A Commander for modern Go CLI interactions
    - url: https://pkg.go.dev/github.com/spf13/cobra@v1.10.2
      title: Go module v1.10.2 documentation
      published: null
      accessed: 2026-12-10
      quote: Package cobra is a commander providing a simple interface to create powerful modern CLI interfaces.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
