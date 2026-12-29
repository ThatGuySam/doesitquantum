---
schema_version: 3
description: OpenID Connect extension for Doorkeeper.
description_source: https://rubygems.org/api/v1/gems/doorkeeper-openid_connect.json
latest_known_version: 2.1.1
latest_known_version_source: https://rubygems.org/api/v1/gems/doorkeeper-openid_connect.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: rubygems/doorkeeper-openid_connect
id: "doorkeeper-openid_connect"
name: "doorkeeper-openid_connect"
kind: "package"
ecosystem: "rubygems"
vendor: "doorkeeper-gem"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from the hosting stack for HTTPS."
  sources:
    - url: "https://rubygems.org/api/v1/gems/doorkeeper-openid_connect.json"
      title: "RubyGems publisher metadata for doorkeeper-openid_connect"
      published: null
      accessed: "2026-12-03"
      quote: "OpenID Connect extension for Doorkeeper."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Check OIDC ID-token signature selection."
  sources:
    - url: "https://rubygems.org/api/v1/gems/doorkeeper-openid_connect.json"
      title: "RubyGems publisher metadata for doorkeeper-openid_connect"
      published: null
      accessed: "2026-12-03"
      quote: "OpenID Connect extension for Doorkeeper."
summary: "The Doorkeeper OpenID Connect extension depends on the jwt gem. Its ID token signing algorithm and the host’s TLS configuration remain unverified."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: token-signing
scope_sources:
  - url: https://rubygems.org/api/v1/gems/doorkeeper-openid_connect.json
    title: RubyGems publisher metadata for doorkeeper-openid_connect
    published: null
    accessed: '2026-12-03'
    quote: OpenID Connect extension for Doorkeeper.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/doorkeeper-openid_connect.json
    title: RubyGems publisher metadata for doorkeeper-openid_connect
    published: null
    accessed: '2026-12-03'
    quote: OpenID Connect extension for Doorkeeper.
    id: signatures-1
  - id: registry-1
    url: https://rubygems.org/api/v2/rubygems/doorkeeper-openid_connect/versions/2.1.1.json
    title: doorkeeper-openid_connect 2.1.1 registry dependency declaration
    quote: '{"name":"jwt","requirements":">= 2.5"}'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: token-signing
    label: Doorkeeper OIDC token signing
    operation: token-signing
    plane: data
    applies_when: The Doorkeeper extension signs an OpenID Connect ID token.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: requirement-1
        role: server
        capability: signatures
        group: jwt
        target: rubygems/jwt
        version_constraint: '>= 2.5'
        applies_when: The extension uses the jwt gem to sign an ID token.
        feature: JWT library used for identity tokens
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 2.1.1 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: rubygems/doorkeeper
    constraint: ">= 5.5, < 7.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/doorkeeper-openid_connect/versions/2.1.1.json
    basis: declared
  - target: rubygems/jwt
    constraint: ">= 2.5"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/doorkeeper-openid_connect/versions/2.1.1.json
    basis: declared
---

The Doorkeeper OpenID Connect extension depends on the jwt gem. Its ID token signing algorithm and the host’s TLS configuration remain unverified.
