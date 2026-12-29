---
schema_version: 3
description: Gorilla Handlers provides HTTP middleware for Go’s net/http package.
description_source: https://raw.githubusercontent.com/gorilla/handlers/v1.5.2/README.md
latest_known_version: v1.5.2
latest_known_version_source: https://proxy.golang.org/github.com/gorilla/handlers/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package wraps a caller’s HTTP handler with middleware and relies on the host server for connections.
aliases: []
registry: go/github.com/gorilla/handlers
dependencies:
  - target: go/github.com/felixge/httpsnoop
    constraint: v1.0.3
    usage: runtime
    source: https://proxy.golang.org/github.com/gorilla/handlers/@v/v1.5.2.mod
    basis: declared
id: "github.com/gorilla/handlers"
name: "github.com/gorilla/handlers"
kind: "package"
ecosystem: "go"
vendor: "gorilla"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/gorilla/handlers
      title: gorilla/handlers repository description
      published: null
      accessed: 2026-12-03
      quote: Package gorilla/handlers is a collection of useful middleware for Go HTTP services & web applications 🛃
    - url: https://raw.githubusercontent.com/gorilla/handlers/v1.5.2/README.md
      title: go/github.com/gorilla/handlers · upstream operation
      published: null
      accessed: 2026-12-10
      quote: Package handlers is a collection of handlers (aka "HTTP middleware")
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/gorilla/handlers
      title: gorilla/handlers repository description
      published: null
      accessed: 2026-12-03
      quote: Package gorilla/handlers is a collection of useful middleware for Go HTTP services & web applications 🛃
    - url: https://raw.githubusercontent.com/gorilla/handlers/v1.5.2/README.md
      title: go/github.com/gorilla/handlers · upstream operation
      published: null
      accessed: 2026-12-10
      quote: Package handlers is a collection of handlers (aka "HTTP middleware")
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
