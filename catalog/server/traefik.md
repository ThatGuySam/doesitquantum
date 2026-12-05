---
schema_version: 3
description: Traefik is a reverse proxy and load balancer for applications.
description_source: https://github.com/traefik/traefik
latest_known_version: v3.8.0
latest_known_version_source: https://api.github.com/repos/traefik/traefik/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "traefik"
name: "Traefik"
kind: "server"
ecosystem: "server"
vendor: "Traefik Labs"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "2.11.26"
  algorithm: "X25519MLKEM768"
  note: "inherits from: go-crypto-tls >= 1.24 with unset curvePreferences; threshold derived from the tagged builds. Earlier catalog scope and release details include 2.11.26 / 3.4.2."
  sources:
    - url: "https://raw.githubusercontent.com/traefik/traefik/v3.4.2/go.mod"
      title: "raw.githubusercontent.com/traefik/traefik/v3.4.2/go.mod"
      published: null
      accessed: "2026-12-03"
      quote: "go 1.24.0"
    - url: "https://raw.githubusercontent.com/traefik/traefik/v2.11.26/go.mod"
      title: "raw.githubusercontent.com/traefik/traefik/v2.11.26/go.mod"
      published: null
      accessed: "2026-12-03"
      quote: "go 1.24.0"
    - url: "https://raw.githubusercontent.com/traefik/traefik/v3.4.2/pkg/tls/tlsmanager.go"
      title: "raw.githubusercontent.com/traefik/traefik/v3.4.2/pkg/tls/tlsmanager.go"
      published: null
      accessed: "2026-12-03"
      quote: "if tlsOption.CurvePreferences != nil"
    - url: "https://go.dev/doc/go1.24"
      title: "Go 1.24 Release Notes - The Go Programming Language"
      published: null
      accessed: "2026-12-03"
      quote: "enabled by default when Config.CurvePreferences is nil."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The release’s TLS signature selection and matching credentials were not established."
  sources: []
summary: "Check both the bundled Go version and the TLS options on the router."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/traefik/traefik/v3.4.2/go.mod
    title: raw.githubusercontent.com/traefik/traefik/v3.4.2/go.mod
    published: null
    accessed: '2026-12-03'
    quote: go 1.24.0
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/traefik/traefik/v2.11.26/go.mod
    title: raw.githubusercontent.com/traefik/traefik/v2.11.26/go.mod
    published: null
    accessed: '2026-12-03'
    quote: go 1.24.0
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/traefik/traefik/v3.4.2/pkg/tls/tlsmanager.go
    title: raw.githubusercontent.com/traefik/traefik/v3.4.2/pkg/tls/tlsmanager.go
    published: null
    accessed: '2026-12-03'
    quote: if tlsOption.CurvePreferences != nil
    id: key-exchange-3
  - url: https://go.dev/doc/go1.24
    title: Go 1.24 Release Notes - The Go Programming Language
    published: null
    accessed: '2026-12-03'
    quote: enabled by default when Config.CurvePreferences is nil.
    id: key-exchange-4
scopes:
  - id: tls
    label: Traefik HTTPS router listener
    operation: tls
    plane: data
    applies_when: A tagged Traefik build from the documented Go 1.24 line with CurvePreferences unset and a hybrid-capable client.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - key-exchange-4
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        note: 'inherits from: go-crypto-tls >= 1.24 with unset curvePreferences; threshold derived from the tagged builds.'
        basis: primary
        since_version: 2.11.26 / 3.4.2
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - key-exchange-4
    dependency_review:
      key_exchange:
        status: complete
        note: Go supplies the hybrid group under the stock curve policy for this build.
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - key-exchange-4
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: server
        capability: key_exchange
        group: go
        target: runtime/go
        version_constraint: Go 1.24 or later, tagged build
        applies_when: A tagged Traefik build from the documented Go 1.24 line with CurvePreferences unset and a hybrid-capable client.
        feature: TLS group implementation
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - key-exchange-4
        selection: selected
        evaluation:
          status: met
          note: The tagged build and default curve setting select Go’s hybrid TLS group.
          bound_version: Go 1.24 in the documented release
          source_refs:
            - key-exchange-1
            - key-exchange-2
            - key-exchange-3
            - key-exchange-4
---

Check both the bundled Go version and the TLS options on the router.
