---
schema_version: 3
description: Extends the ruby-jwt gem with EdDSA signing, verification and JWK importing/exporting.
description_source: https://rubygems.org/api/v1/gems/jwt-eddsa.json
latest_known_version: 2.0.0
latest_known_version_source: https://rubygems.org/api/v1/gems/jwt-eddsa.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: rubygems/jwt-eddsa
dependencies:
  - target: rubygems/base64
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/jwt-eddsa/versions/2.0.0.json
    basis: declared
  - target: rubygems/ed25519
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/jwt-eddsa/versions/2.0.0.json
    basis: declared
  - target: rubygems/jwt
    constraint: ">= 2.9.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/jwt-eddsa/versions/2.0.0.json
    basis: declared
id: "jwt-eddsa"
name: "jwt-eddsa"
kind: "package"
ecosystem: "rubygems"
vendor: "jwt"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://rubygems.org/api/v1/gems/jwt-eddsa.json"
      title: "RubyGems publisher metadata for jwt-eddsa"
      published: null
      accessed: "2026-12-03"
      quote: "Extends the ruby-jwt gem with EdDSA signing, verification and JWK importing/exporting"
signatures:
  status: not-pq
  since_version: null
  algorithm: Ed25519
  note: The EdDSA extension uses Ed25519.
  sources:
    - url: https://rubygems.org/api/v1/gems/jwt-eddsa.json
      title: RubyGems publisher metadata for jwt-eddsa
      published: null
      accessed: 2026-12-03
      quote: EdDSA
    - url: https://raw.githubusercontent.com/jwt/ruby-jwt-eddsa/main/README.md
      title: Upstream signature implementation
      published: null
      accessed: 2026-12-10
      quote: "Two algorithm names are supported for Ed25519 keys:"
summary: "The jwt-eddsa extension adds Ed25519 signing and verification to ruby-jwt."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: token-signing
scope_sources:
  - url: https://rubygems.org/api/v1/gems/jwt-eddsa.json
    title: RubyGems publisher metadata for jwt-eddsa
    published: null
    accessed: '2026-12-03'
    quote: Extends the ruby-jwt gem with EdDSA signing, verification and JWK importing/exporting
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/jwt-eddsa.json
    title: RubyGems publisher metadata for jwt-eddsa
    published: null
    accessed: '2026-12-03'
    quote: EdDSA
    id: signatures-1
  - id: registry-1
    url: https://rubygems.org/api/v2/rubygems/jwt-eddsa/versions/2.0.0.json
    title: jwt-eddsa 2.0.0 registry dependency declaration
    quote: '{"name":"ed25519","requirements":">= 0"}'
    published: null
    accessed: '2026-12-03'
  - id: registry-2
    url: https://rubygems.org/api/v2/rubygems/jwt-eddsa/versions/2.0.0.json
    title: jwt-eddsa 2.0.0 registry dependency declaration
    quote: '{"name":"jwt","requirements":">= 2.9.0"}'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: token-signing
    label: Ruby JWT EdDSA signing extension
    operation: token-signing
    plane: data
    applies_when: The application selects the EdDSA extension to sign or verify a JWT with an Ed25519 key.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
      - registry-2
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: This extension adds EdDSA to ruby-jwt.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: requirement-1
        role: local
        capability: signatures
        group: ed25519
        target: rubygems/ed25519
        version_constraint: '>= 0'
        applies_when: The extension calls the ed25519 gem for the signature operation.
        feature: Ed25519 signature implementation
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 2.0.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
      - id: requirement-2
        role: local
        capability: signatures
        group: jwt
        target: rubygems/jwt
        version_constraint: '>= 2.9.0'
        applies_when: The application uses the jwt gem to serialize or verify the signed token.
        feature: JWS serialization and verification API
        source_refs:
          - registry-2
        selection: selected
        evaluation:
          status: unresolved
          note: The 2.0.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

The jwt-eddsa extension adds Ed25519 signing and verification to ruby-jwt.
