---
schema_version: 3
description: Package color is an ANSI color package to output colorized or SGR defined output to the standard output.
description_source: https://pkg.go.dev/github.com/fatih/color
latest_known_version: v1.19.0
latest_known_version_source: https://proxy.golang.org/github.com/fatih/color/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package formats terminal text with ANSI color control sequences.
aliases: []
registry: go/github.com/fatih/color
dependencies:
  - target: go/github.com/mattn/go-colorable
    constraint: v0.1.14
    usage: runtime
    source: https://proxy.golang.org/github.com/fatih/color/@v/v1.19.0.mod
    basis: declared
  - target: go/github.com/mattn/go-isatty
    constraint: v0.0.20
    usage: runtime
    source: https://proxy.golang.org/github.com/fatih/color/@v/v1.19.0.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.42.0
    usage: runtime
    source: https://proxy.golang.org/github.com/fatih/color/@v/v1.19.0.mod
    basis: declared
id: "github.com/fatih/color"
name: "github.com/fatih/color"
kind: "package"
ecosystem: "go"
vendor: "fatih"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/fatih/color
      title: fatih/color repository description
      published: null
      accessed: 2026-12-03
      quote: Color package for Go (golang)
    - url: https://pkg.go.dev/github.com/fatih/color@v1.19.0
      title: Go module publisher documentation
      published: null
      accessed: 2026-12-10
      quote: Package color is an ANSI color package to output colorized or SGR defined output to the standard output.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/fatih/color
      title: fatih/color repository description
      published: null
      accessed: 2026-12-03
      quote: Color package for Go (golang)
    - url: https://pkg.go.dev/github.com/fatih/color@v1.19.0
      title: Go module publisher documentation
      published: null
      accessed: 2026-12-10
      quote: Package color is an ANSI color package to output colorized or SGR defined output to the standard output.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
