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
summary: "Goth supports multiple authentication providers. The chosen provider client and HTTP transport determine the TLS settings for outbound requests."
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
    applies_when: A Goth provider connects to an authentication service over HTTPS.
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
        applies_when: The selected provider uses golang.org/x/oauth2 for HTTPS requests.
        feature: OAuth request transport for provider integrations
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The v1.82.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: go/github.com/go-chi/chi/v5
    constraint: v5.2.2
    usage: runtime
    source: https://proxy.golang.org/github.com/markbates/goth/@v/v1.82.0.mod
    basis: declared
  - target: go/github.com/golang-jwt/jwt/v5
    constraint: v5.2.2
    usage: runtime
    source: https://proxy.golang.org/github.com/markbates/goth/@v/v1.82.0.mod
    basis: declared
  - target: go/github.com/gorilla/mux
    constraint: v1.6.2
    usage: runtime
    source: https://proxy.golang.org/github.com/markbates/goth/@v/v1.82.0.mod
    basis: declared
  - target: go/github.com/gorilla/pat
    constraint: v0.0.0-20180118222023-199c85a7f6d1
    usage: runtime
    source: https://proxy.golang.org/github.com/markbates/goth/@v/v1.82.0.mod
    basis: declared
  - target: go/github.com/gorilla/sessions
    constraint: v1.1.1
    usage: runtime
    source: https://proxy.golang.org/github.com/markbates/goth/@v/v1.82.0.mod
    basis: declared
  - target: go/github.com/jarcoal/httpmock
    constraint: v0.0.0-20180424175123-9c70cfe4a1da
    usage: runtime
    source: https://proxy.golang.org/github.com/markbates/goth/@v/v1.82.0.mod
    basis: declared
  - target: go/github.com/lestrrat-go/jwx
    constraint: v1.2.29
    usage: runtime
    source: https://proxy.golang.org/github.com/markbates/goth/@v/v1.82.0.mod
    basis: declared
  - target: go/github.com/markbates/going
    constraint: v1.0.0
    usage: runtime
    source: https://proxy.golang.org/github.com/markbates/goth/@v/v1.82.0.mod
    basis: declared
  - target: go/github.com/mrjones/oauth
    constraint: v0.0.0-20180629183705-f4e24b6d100c
    usage: runtime
    source: https://proxy.golang.org/github.com/markbates/goth/@v/v1.82.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.9.0
    usage: runtime
    source: https://proxy.golang.org/github.com/markbates/goth/@v/v1.82.0.mod
    basis: declared
  - target: go/golang.org/x/oauth2
    constraint: v0.27.0
    usage: runtime
    source: https://proxy.golang.org/github.com/markbates/goth/@v/v1.82.0.mod
    basis: declared
---

Goth supports multiple authentication providers. The chosen provider client and HTTP transport determine the TLS settings for outbound requests.
