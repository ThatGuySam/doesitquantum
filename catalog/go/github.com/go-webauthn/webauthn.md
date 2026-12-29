---
schema_version: 3
description: This Go library supports WebAuthn for applications that offer passwordless or multifactor authentication.
description_source: https://raw.githubusercontent.com/go-webauthn/webauthn/v0.18.2/README.md
latest_known_version: v0.18.2
latest_known_version_source: https://proxy.golang.org/github.com/go-webauthn/webauthn/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: go/github.com/go-webauthn/webauthn
dependencies:
  - target: go/github.com/fxamacker/cbor/v2
    constraint: v2.9.4
    usage: runtime
    source: https://proxy.golang.org/github.com/go-webauthn/webauthn/@v/v0.18.2.mod
    basis: declared
  - target: go/github.com/go-viper/mapstructure/v2
    constraint: v2.5.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-webauthn/webauthn/@v/v0.18.2.mod
    basis: declared
  - target: go/github.com/go-webauthn/x
    constraint: v0.3.1
    usage: runtime
    source: https://proxy.golang.org/github.com/go-webauthn/webauthn/@v/v0.18.2.mod
    basis: declared
  - target: go/github.com/golang-jwt/jwt/v5
    constraint: v5.3.1
    usage: runtime
    source: https://proxy.golang.org/github.com/go-webauthn/webauthn/@v/v0.18.2.mod
    basis: declared
  - target: go/github.com/google/go-tpm
    constraint: v0.9.8
    usage: runtime
    source: https://proxy.golang.org/github.com/go-webauthn/webauthn/@v/v0.18.2.mod
    basis: declared
  - target: go/github.com/google/uuid
    constraint: v1.6.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-webauthn/webauthn/@v/v0.18.2.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/github.com/go-webauthn/webauthn/@v/v0.18.2.mod
    basis: declared
  - target: go/github.com/tinylib/msgp
    constraint: v1.6.4
    usage: runtime
    source: https://proxy.golang.org/github.com/go-webauthn/webauthn/@v/v0.18.2.mod
    basis: declared
  - target: go/go.uber.org/mock
    constraint: v0.6.0
    usage: runtime
    source: https://proxy.golang.org/github.com/go-webauthn/webauthn/@v/v0.18.2.mod
    basis: declared
id: "github.com/go-webauthn/webauthn"
name: "github.com/go-webauthn/webauthn"
kind: "package"
ecosystem: "go"
vendor: "go-webauthn"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/go-webauthn/webauthn"
      title: "go-webauthn/webauthn repository description"
      published: null
      accessed: "2026-12-03"
      quote: "FIDO2 Conformant WebAuthn and Passkey backend library for golang"
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "v0.18.0"
  algorithm: "ML-DSA-44, ML-DSA-65 and ML-DSA-87"
  note: "Requires Go 1.27 and a compatible authenticator and credential policy."
  sources:
    - url: "https://github.com/go-webauthn/webauthn/releases/tag/v0.18.0"
      title: "go-webauthn/webauthn v0.18.0 release notes"
      published: "2026-08-27"
      accessed: "2026-12-03"
      quote: "Cryptography with support for ML-DSA-44, ML-DSA-65, and ML-DSA-87 when used with go 1.27."
    - url: "https://raw.githubusercontent.com/go-webauthn/webauthn/v0.18.2/webauthn/registration_credential_parameters_mldsa.go"
      title: "go-webauthn credential algorithm selection"
      published: null
      accessed: "2026-12-28"
      quote: "func CredentialParametersPQCRecommendedL3() []protocol.CredentialParameter {"
summary: "The opt-in credential list prefers ML-DSA and includes classical fallbacks. Check the authenticator and enforce the intended registration policy."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: webauthn
scope_sources:
  - url: https://github.com/go-webauthn/webauthn
    title: go-webauthn/webauthn repository description
    published: null
    accessed: '2026-12-03'
    quote: FIDO2 Conformant WebAuthn and Passkey backend library for golang
    id: key-exchange-1
  - url: https://github.com/go-webauthn/webauthn/releases/tag/v0.18.0
    title: go-webauthn/webauthn v0.18.0 release notes
    published: '2026-08-27'
    accessed: '2026-12-03'
    quote: Cryptography with support for ML-DSA-44, ML-DSA-65, and ML-DSA-87 when used with go 1.27.
    id: signatures-1
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/go-webauthn/webauthn/v0.18.2/webauthn/registration_credential_parameters_mldsa.go"
    title: "go-webauthn credential algorithm selection"
    published: null
    accessed: "2026-12-28"
    quote: "func CredentialParametersPQCRecommendedL3() []protocol.CredentialParameter {"
scopes:
  - id: webauthn
    label: Go WebAuthn relying-party verification
    operation: webauthn
    plane: data
    applies_when: The relying party allows ML-DSA credentials on Go 1.27 or later and the authenticator supports a matching algorithm.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: server
        capability: signatures
        status: pq-opt-in
        note: Requires Go 1.27 and a compatible authenticator and credential policy.
        basis: primary
        since_version: v0.18.0
        algorithm: ML-DSA-44, ML-DSA-65 and ML-DSA-87
        source_refs:
          - signatures-1
          - signatures-setup
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

The opt-in credential list prefers ML-DSA and includes classical fallbacks. Check the authenticator and enforce the intended registration policy.
