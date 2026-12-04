---
schema_version: 3
description: Package goth provides a simple, clean, and idiomatic way to write authentication packages for Go web applications.
description_source: https://pkg.go.dev/github.com/markbates/goth
latest_known_version: v1.82.0
latest_known_version_source: https://proxy.golang.org/github.com/markbates/goth/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/github.com/markbates/goth
id: "github.com/markbates/goth"
name: "github.com/markbates/goth"
kind: "package"
ecosystem: "go"
vendor: "markbates"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from provider libraries and Go net/http."
  sources:
    - url: "https://github.com/markbates/goth"
      title: "markbates/goth repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Package goth provides a simple, clean, and idiomatic way to write authentication packages for Go web applications."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from provider libraries and Go net/http."
  sources:
    - url: "https://github.com/markbates/goth"
      title: "markbates/goth repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Package goth provides a simple, clean, and idiomatic way to write authentication packages for Go web applications."
summary: "Check provider libraries and Go net/http for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/markbates/goth
    title: markbates/goth repository description
    published: null
    accessed: '2026-12-03'
    quote: Package goth provides a simple, clean, and idiomatic way to write authentication packages for Go web applications.
    id: key-exchange-1
  - url: https://github.com/markbates/goth
    title: markbates/goth repository description
    published: null
    accessed: '2026-12-03'
    quote: Package goth provides a simple, clean, and idiomatic way to write authentication packages for Go web applications.
    id: signatures-1
  - id: registry-1
    url: https://proxy.golang.org/github.com/markbates/goth/@v/v1.82.0.mod
    title: github.com/markbates/goth v1.82.0 registry dependency declaration
    quote: golang.org/x/oauth2 v0.27.0
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: Goth OAuth provider HTTPS
    operation: tls
    plane: data
    applies_when: Check provider libraries and Go net/http for the effective algorithms.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from provider libraries and Go net/http.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: oauth2
        target: go/golang.org/x/oauth2
        version_constraint: v0.27.0
        applies_when: Check provider libraries and Go net/http for the effective algorithms.
        feature: OAuth request transport for provider integrations
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The v1.82.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

Check provider libraries and Go net/http for the effective algorithms.
