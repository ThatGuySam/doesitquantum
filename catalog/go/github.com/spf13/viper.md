---
schema_version: 3
description: Viper is heading towards v2 and we would love to hear what you would like to see in it.
description_source: https://pkg.go.dev/github.com/spf13/viper
latest_known_version: v1.21.0
latest_known_version_source: https://proxy.golang.org/github.com/spf13/viper/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: go/github.com/spf13/viper
dependencies:
  - target: go/github.com/fsnotify/fsnotify
    constraint: v1.9.0
    usage: runtime
    source: https://proxy.golang.org/github.com/spf13/viper/@v/v1.21.0.mod
    basis: declared
  - target: go/github.com/go-viper/mapstructure/v2
    constraint: v2.4.0
    usage: runtime
    source: https://proxy.golang.org/github.com/spf13/viper/@v/v1.21.0.mod
    basis: declared
  - target: go/github.com/pelletier/go-toml/v2
    constraint: v2.2.4
    usage: runtime
    source: https://proxy.golang.org/github.com/spf13/viper/@v/v1.21.0.mod
    basis: declared
  - target: go/github.com/sagikazarmark/locafero
    constraint: v0.11.0
    usage: runtime
    source: https://proxy.golang.org/github.com/spf13/viper/@v/v1.21.0.mod
    basis: declared
  - target: go/github.com/spf13/afero
    constraint: v1.15.0
    usage: runtime
    source: https://proxy.golang.org/github.com/spf13/viper/@v/v1.21.0.mod
    basis: declared
  - target: go/github.com/spf13/cast
    constraint: v1.10.0
    usage: runtime
    source: https://proxy.golang.org/github.com/spf13/viper/@v/v1.21.0.mod
    basis: declared
  - target: go/github.com/spf13/pflag
    constraint: v1.0.10
    usage: runtime
    source: https://proxy.golang.org/github.com/spf13/viper/@v/v1.21.0.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.11.1
    usage: runtime
    source: https://proxy.golang.org/github.com/spf13/viper/@v/v1.21.0.mod
    basis: declared
  - target: go/github.com/subosito/gotenv
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/github.com/spf13/viper/@v/v1.21.0.mod
    basis: declared
  - target: go/go.yaml.in/yaml/v3
    constraint: v3.0.4
    usage: runtime
    source: https://proxy.golang.org/github.com/spf13/viper/@v/v1.21.0.mod
    basis: declared
id: "github.com/spf13/viper"
name: "github.com/spf13/viper"
kind: "package"
ecosystem: "go"
vendor: "spf13"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/spf13/viper"
      title: "spf13/viper repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Go configuration with fangs"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/spf13/viper"
      title: "spf13/viper repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Go configuration with fangs"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/spf13/viper/v1.21.0/README.md
    title: Viper 1.21.0 remote configuration documentation
    published: null
    accessed: 2026-12-10
    quote: To enable remote support in Viper
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: No public-key cryptography in the package’s documented role.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: Optional Viper remote NATS configuration
    operation: tls
    plane: data
    applies_when: When the program imports the separate viper/remote module and selects a NATS endpoint configured for TLS.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: go/github.com/spf13/viper/remote
        version_constraint: Documented optional remote module v1.21.0
        applies_when: When the program imports the separate viper/remote module and selects a NATS endpoint configured for TLS.
        feature: Optional Viper remote NATS configuration
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: go/github.com/spf13/viper/remote
        version_constraint: Documented optional remote module v1.21.0
        applies_when: When the program imports the separate viper/remote module and selects a NATS endpoint configured for TLS.
        feature: Optional Viper remote NATS configuration
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

No public-key cryptography in the package’s documented role.
