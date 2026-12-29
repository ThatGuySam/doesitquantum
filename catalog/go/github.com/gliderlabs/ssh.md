---
schema_version: 3
description: Package ssh wraps the crypto/ssh package with a higher-level API for building SSH servers.
description_source: https://pkg.go.dev/github.com/gliderlabs/ssh
latest_known_version: v0.3.8
latest_known_version_source: https://proxy.golang.org/github.com/gliderlabs/ssh/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/github.com/gliderlabs/ssh
id: "github.com/gliderlabs/ssh"
name: "github.com/gliderlabs/ssh"
kind: "package"
ecosystem: "go"
vendor: "gliderlabs"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from golang.org/x/crypto/ssh."
  sources:
    - url: "https://github.com/gliderlabs/ssh"
      title: "gliderlabs/ssh repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Easy SSH servers in Golang"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from golang.org/x/crypto/ssh."
  sources:
    - url: "https://github.com/gliderlabs/ssh"
      title: "gliderlabs/ssh repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Easy SSH servers in Golang"
summary: "Glider Labs SSH wraps Go’s x/crypto/ssh package. The resolved package version and server configuration determine the SSH algorithms offered."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: ssh
scope_sources:
  - url: https://github.com/gliderlabs/ssh
    title: gliderlabs/ssh repository description
    published: null
    accessed: '2026-12-03'
    quote: Easy SSH servers in Golang
    id: key-exchange-1
  - url: https://github.com/gliderlabs/ssh
    title: gliderlabs/ssh repository description
    published: null
    accessed: '2026-12-03'
    quote: Easy SSH servers in Golang
    id: signatures-1
  - id: ssh-server-wrapper
    url: https://pkg.go.dev/github.com/gliderlabs/ssh
    title: Go SSH server wrapper
    quote: wraps the crypto/ssh package with a higher-level API for building SSH servers
    published: null
    accessed: '2026-12-03'
  - id: registry-2
    url: https://proxy.golang.org/github.com/gliderlabs/ssh/@v/v0.3.8.mod
    title: github.com/gliderlabs/ssh v0.3.8 registry dependency declaration
    quote: golang.org/x/crypto v0.31.0
    published: null
    accessed: '2026-12-03'
scopes:
  - id: ssh
    label: Go wrapper SSH listener
    operation: ssh
    plane: data
    applies_when: The Go application uses the Glider Labs SSH server to accept incoming connections.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - ssh-server-wrapper
      - registry-2
    claims:
      - role: server
        capability: key_exchange
        status: unknown
        note: Inherits from golang.org/x/crypto/ssh.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: server
        capability: key_exchange
        group: ssh
        target: go/golang.org/x/crypto/ssh
        version_constraint: Resolved golang.org/x/crypto/ssh build
        applies_when: The server uses golang.org/x/crypto/ssh to negotiate SSH key exchange.
        feature: SSH subpackage used by the listener
        source_refs:
          - ssh-server-wrapper
        selection: selected
        evaluation:
          status: unresolved
          note: The wrapper delegates the handshake. Verify the linked package and server settings.
      - id: requirement-2
        role: server
        capability: key_exchange
        group: crypto
        target: go/golang.org/x/crypto
        version_constraint: v0.31.0
        applies_when: The build resolves the SSH implementation through the golang.org/x/crypto module.
        feature: SSH exchange implementation from the module
        source_refs:
          - registry-2
          - ssh-server-wrapper
        selection: selected
        evaluation:
          status: unresolved
          note: The v0.3.8 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: go/github.com/anmitsu/go-shlex
    constraint: v0.0.0-20200514113438-38f4b401e2be
    usage: runtime
    source: https://proxy.golang.org/github.com/gliderlabs/ssh/@v/v0.3.8.mod
    basis: declared
  - target: go/golang.org/x/crypto
    constraint: v0.31.0
    usage: runtime
    source: https://proxy.golang.org/github.com/gliderlabs/ssh/@v/v0.3.8.mod
    basis: declared
---

Glider Labs SSH wraps Go’s x/crypto/ssh package. The resolved package version and server configuration determine the SSH algorithms offered.
