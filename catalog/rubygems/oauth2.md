---
schema_version: 3
description: This Ruby library provides a client for OAuth and OpenID Connect.
description_source: https://rubygems.org/api/v1/gems/oauth2.json
latest_known_version: 2.1.0
latest_known_version_source: https://rubygems.org/api/v1/gems/oauth2.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/oauth2
id: "oauth2"
name: "oauth2"
kind: "package"
ecosystem: "rubygems"
vendor: "ruby-oauth"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Faraday and its selected adapter."
  sources:
    - url: "https://rubygems.org/api/v1/gems/oauth2.json"
      title: "RubyGems publisher metadata for oauth2"
      published: null
      accessed: "2026-12-03"
      quote: "🔐 A Ruby wrapper for the OAuth 2.0 Authorization Framework, including the OAuth 2.1 draft spec, and OpenID Connect (OIDC)"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Faraday TLS and separately configured auth flows."
  sources:
    - url: "https://rubygems.org/api/v1/gems/oauth2.json"
      title: "RubyGems publisher metadata for oauth2"
      published: null
      accessed: "2026-12-03"
      quote: "🔐 A Ruby wrapper for the OAuth 2.0 Authorization Framework, including the OAuth 2.1 draft spec, and OpenID Connect (OIDC)"
summary: "The oauth2 gem depends on Faraday for HTTP requests. The selected adapter handles HTTPS, while the OAuth flow determines how the client authenticates."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/oauth2.json
    title: RubyGems publisher metadata for oauth2
    published: null
    accessed: '2026-12-03'
    quote: 🔐 A Ruby wrapper for the OAuth 2.0 Authorization Framework, including the OAuth 2.1 draft spec, and OpenID Connect (OIDC)
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/oauth2.json
    title: RubyGems publisher metadata for oauth2
    published: null
    accessed: '2026-12-03'
    quote: 🔐 A Ruby wrapper for the OAuth 2.0 Authorization Framework, including the OAuth 2.1 draft spec, and OpenID Connect (OIDC)
    id: signatures-1
  - id: registry-1
    url: https://rubygems.org/api/v2/rubygems/oauth2/versions/2.1.0.json
    title: oauth2 2.1.0 registry dependency declaration
    quote: '{"name":"faraday","requirements":">= 0.17.3, < 4.0"}'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: Ruby OAuth2 outbound HTTPS
    operation: tls
    plane: data
    applies_when: The Ruby OAuth client sends a token request over HTTPS.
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
        note: Inherits from Faraday and its selected adapter.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: faraday
        target: rubygems/faraday
        version_constraint: '>= 0.17.3, < 4.0'
        applies_when: The token request uses Faraday and its configured HTTP adapter.
        feature: HTTP transport for token requests
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 2.1.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: rubygems/anonymous_loader
    constraint: ~> 0.1, >= 0.1.5
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/oauth2/versions/2.1.0.json
    basis: declared
  - target: rubygems/auth-sanitizer
    constraint: ~> 0.2, >= 0.2.5
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/oauth2/versions/2.1.0.json
    basis: declared
  - target: rubygems/faraday
    constraint: ">= 0.17.3, < 4.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/oauth2/versions/2.1.0.json
    basis: declared
  - target: rubygems/jwt
    constraint: ">= 1.0, < 4.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/oauth2/versions/2.1.0.json
    basis: declared
  - target: rubygems/logger
    constraint: ~> 1.2
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/oauth2/versions/2.1.0.json
    basis: declared
  - target: rubygems/multi_xml
    constraint: ~> 0.5
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/oauth2/versions/2.1.0.json
    basis: declared
  - target: rubygems/rack
    constraint: ">= 1.2, < 4"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/oauth2/versions/2.1.0.json
    basis: declared
  - target: rubygems/snaky_hash
    constraint: ~> 2.0, >= 2.0.9
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/oauth2/versions/2.1.0.json
    basis: declared
  - target: rubygems/version_gem
    constraint: ~> 1.1, >= 1.1.17
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/oauth2/versions/2.1.0.json
    basis: declared
---

The oauth2 gem depends on Faraday for HTTP requests. The selected adapter handles HTTPS, while the OAuth flow determines how the client authenticates.
