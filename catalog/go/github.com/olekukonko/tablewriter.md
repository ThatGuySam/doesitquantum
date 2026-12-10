---
schema_version: 3
description: Tablewriter is a Go library for generating rich text-based tables with support for multiple output formats.
description_source: https://pkg.go.dev/github.com/olekukonko/tablewriter
latest_known_version: v1.1.5
latest_known_version_source: https://proxy.golang.org/github.com/olekukonko/tablewriter/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package renders tabular data as text.
aliases: []
registry: go/github.com/olekukonko/tablewriter
dependencies:
  - target: go/github.com/clipperhouse/displaywidth
    constraint: v0.10.0
    usage: runtime
    source: https://proxy.golang.org/github.com/olekukonko/tablewriter/@v/v1.1.5.mod
    basis: declared
  - target: go/github.com/clipperhouse/uax29/v2
    constraint: v2.6.0
    usage: runtime
    source: https://proxy.golang.org/github.com/olekukonko/tablewriter/@v/v1.1.5.mod
    basis: declared
  - target: go/github.com/fatih/color
    constraint: v1.18.0
    usage: runtime
    source: https://proxy.golang.org/github.com/olekukonko/tablewriter/@v/v1.1.5.mod
    basis: declared
  - target: go/github.com/mattn/go-runewidth
    constraint: v0.0.19
    usage: runtime
    source: https://proxy.golang.org/github.com/olekukonko/tablewriter/@v/v1.1.5.mod
    basis: declared
  - target: go/github.com/olekukonko/errors
    constraint: v1.2.0
    usage: runtime
    source: https://proxy.golang.org/github.com/olekukonko/tablewriter/@v/v1.1.5.mod
    basis: declared
  - target: go/github.com/olekukonko/ll
    constraint: v0.1.6
    usage: runtime
    source: https://proxy.golang.org/github.com/olekukonko/tablewriter/@v/v1.1.5.mod
    basis: declared
  - target: go/github.com/olekukonko/ts
    constraint: v0.0.0-20171002115256-78ecb04241c0
    usage: runtime
    source: https://proxy.golang.org/github.com/olekukonko/tablewriter/@v/v1.1.5.mod
    basis: declared
id: "github.com/olekukonko/tablewriter"
name: "github.com/olekukonko/tablewriter"
kind: "package"
ecosystem: "go"
vendor: "olekukonko"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/olekukonko/tablewriter
      title: olekukonko/tablewriter repository description
      published: null
      accessed: 2026-12-03
      quote: ASCII table in golang
    - url: https://raw.githubusercontent.com/olekukonko/tablewriter/v1.1.5/README.md
      title: Go module v1.1.5 documentation
      published: null
      accessed: 2026-12-10
      quote: a Go library for generating **rich text-based tables**
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/olekukonko/tablewriter
      title: olekukonko/tablewriter repository description
      published: null
      accessed: 2026-12-03
      quote: ASCII table in golang
    - url: https://raw.githubusercontent.com/olekukonko/tablewriter/v1.1.5/README.md
      title: Go module v1.1.5 documentation
      published: null
      accessed: 2026-12-10
      quote: a Go library for generating **rich text-based tables**
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
