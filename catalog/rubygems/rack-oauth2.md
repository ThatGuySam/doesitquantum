---
schema_version: 3
description: OAuth 2.0 Server and Client Library.
description_source: https://rubygems.org/api/v1/gems/rack-oauth2.json
latest_known_version: 2.3.0
latest_known_version_source: https://rubygems.org/api/v1/gems/rack-oauth2.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/rack-oauth2
id: "rack-oauth2"
name: "rack-oauth2"
kind: "package"
ecosystem: "rubygems"
vendor: "nov"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from configured HTTPS transport."
  sources:
    - url: "https://rubygems.org/api/v1/gems/rack-oauth2.json"
      title: "RubyGems publisher metadata for rack-oauth2"
      published: null
      accessed: "2026-12-03"
      quote: "OAuth 2.0 Server & Client Library. Both Bearer token type are supported."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from json-jwt for signed assertions when used."
  sources:
    - url: "https://rubygems.org/api/v1/gems/rack-oauth2.json"
      title: "RubyGems publisher metadata for rack-oauth2"
      published: null
      accessed: "2026-12-03"
      quote: "OAuth 2.0 Server & Client Library. Both Bearer token type are supported."
summary: "Rack OAuth2 can send HTTPS requests through Faraday and process signed assertions with json-jwt. The transport and token algorithms are configured separately."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/rack-oauth2.json
    title: RubyGems publisher metadata for rack-oauth2
    published: null
    accessed: '2026-12-03'
    quote: OAuth 2.0 Server & Client Library. Both Bearer token type are supported.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/rack-oauth2.json
    title: RubyGems publisher metadata for rack-oauth2
    published: null
    accessed: '2026-12-03'
    quote: OAuth 2.0 Server & Client Library. Both Bearer token type are supported.
    id: signatures-1
  - id: registry-1
    url: https://rubygems.org/api/v2/rubygems/rack-oauth2/versions/2.3.0.json
    title: rack-oauth2 2.3.0 registry dependency declaration
    quote: '{"name":"json-jwt","requirements":">= 1.11.0"}'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: Rack OAuth outbound HTTPS
    operation: tls
    plane: data
    applies_when: The Rack OAuth2 client sends an HTTPS request.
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
        note: Inherits from configured HTTPS transport.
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
        version_constraint: ~> 2.0
        applies_when: The OAuth client uses the configured Faraday adapter for the request.
        feature: OAuth HTTP transport
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 2.3.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
  - id: token-signing
    label: Rack OAuth token processing
    operation: token-signing
    plane: data
    applies_when: The application processes a signed OAuth assertion.
    roles:
      - local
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
        role: local
        capability: signatures
        group: json-jwt
        target: rubygems/json-jwt
        version_constraint: '>= 1.11.0'
        applies_when: The application uses json-jwt to handle the assertion’s signature.
        feature: JWT token signature processing
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 2.3.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: rubygems/activesupport
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rack-oauth2/versions/2.3.0.json
    basis: declared
  - target: rubygems/attr_required
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rack-oauth2/versions/2.3.0.json
    basis: declared
  - target: rubygems/faraday
    constraint: ~> 2.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rack-oauth2/versions/2.3.0.json
    basis: declared
  - target: rubygems/faraday-follow_redirects
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rack-oauth2/versions/2.3.0.json
    basis: declared
  - target: rubygems/json-jwt
    constraint: ">= 1.11.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rack-oauth2/versions/2.3.0.json
    basis: declared
  - target: rubygems/rack
    constraint: ">= 2.1.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rack-oauth2/versions/2.3.0.json
    basis: declared
---

Rack OAuth2 can send HTTPS requests through Faraday and process signed assertions with json-jwt. The transport and token algorithms are configured separately.
