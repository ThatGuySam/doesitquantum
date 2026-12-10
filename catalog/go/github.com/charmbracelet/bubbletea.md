---
schema_version: 3
description: The fun, functional and stateful way to build terminal apps. A Go framework based on The Elm Architecture.
description_source: https://pkg.go.dev/github.com/charmbracelet/bubbletea
latest_known_version: v1.3.11
latest_known_version_source: https://proxy.golang.org/github.com/charmbracelet/bubbletea/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package provides an event loop and rendering model for terminal interfaces.
aliases: []
registry: go/github.com/charmbracelet/bubbletea
dependencies:
  - target: go/github.com/charmbracelet/lipgloss
    constraint: v1.1.0
    usage: runtime
    source: https://proxy.golang.org/github.com/charmbracelet/bubbletea/@v/v1.3.11.mod
    basis: declared
  - target: go/github.com/charmbracelet/x/ansi
    constraint: v0.10.1
    usage: runtime
    source: https://proxy.golang.org/github.com/charmbracelet/bubbletea/@v/v1.3.11.mod
    basis: declared
  - target: go/github.com/charmbracelet/x/term
    constraint: v0.2.1
    usage: runtime
    source: https://proxy.golang.org/github.com/charmbracelet/bubbletea/@v/v1.3.11.mod
    basis: declared
  - target: go/github.com/erikgeiser/coninput
    constraint: v0.0.0-20211004153227-1c3628e74d0f
    usage: runtime
    source: https://proxy.golang.org/github.com/charmbracelet/bubbletea/@v/v1.3.11.mod
    basis: declared
  - target: go/github.com/mattn/go-localereader
    constraint: v0.0.1
    usage: runtime
    source: https://proxy.golang.org/github.com/charmbracelet/bubbletea/@v/v1.3.11.mod
    basis: declared
  - target: go/github.com/muesli/ansi
    constraint: v0.0.0-20230316100256-276c6243b2f6
    usage: runtime
    source: https://proxy.golang.org/github.com/charmbracelet/bubbletea/@v/v1.3.11.mod
    basis: declared
  - target: go/github.com/muesli/cancelreader
    constraint: v0.2.2
    usage: runtime
    source: https://proxy.golang.org/github.com/charmbracelet/bubbletea/@v/v1.3.11.mod
    basis: declared
  - target: go/golang.org/x/sys
    constraint: v0.36.0
    usage: runtime
    source: https://proxy.golang.org/github.com/charmbracelet/bubbletea/@v/v1.3.11.mod
    basis: declared
id: "github.com/charmbracelet/bubbletea"
name: "github.com/charmbracelet/bubbletea"
kind: "package"
ecosystem: "go"
vendor: "charmbracelet"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/charmbracelet/bubbletea
      title: charmbracelet/bubbletea repository description
      published: null
      accessed: 2026-12-03
      quote: A powerful little TUI framework 🏗
    - url: https://pkg.go.dev/github.com/charmbracelet/bubbletea@v1.3.11
      title: Go module v1.3.11 documentation
      published: null
      accessed: 2026-12-10
      quote: Package tea provides a framework for building rich terminal user interfaces based on the paradigms of The Elm Architecture.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/charmbracelet/bubbletea
      title: charmbracelet/bubbletea repository description
      published: null
      accessed: 2026-12-03
      quote: A powerful little TUI framework 🏗
    - url: https://pkg.go.dev/github.com/charmbracelet/bubbletea@v1.3.11
      title: Go module v1.3.11 documentation
      published: null
      accessed: 2026-12-10
      quote: Package tea provides a framework for building rich terminal user interfaces based on the paradigms of The Elm Architecture.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
