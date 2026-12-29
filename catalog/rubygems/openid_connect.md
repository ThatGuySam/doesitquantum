---
schema_version: 3
description: OpenID Connect Server and Client Library.
description_source: https://rubygems.org/api/v1/gems/openid_connect.json
latest_known_version: 2.5.0
latest_known_version_source: https://rubygems.org/api/v1/gems/openid_connect.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: rubygems/openid_connect
id: "openid_connect"
name: "openid_connect"
kind: "package"
ecosystem: "rubygems"
vendor: "nov"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Check configured HTTPS transport and JOSE encryption."
  sources:
    - url: "https://rubygems.org/api/v1/gems/openid_connect.json"
      title: "RubyGems publisher metadata for openid_connect"
      published: null
      accessed: "2026-12-03"
      quote: "OpenID Connect Server & Client Library"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Check OpenID Connect and JOSE signatures."
  sources:
    - url: "https://rubygems.org/api/v1/gems/openid_connect.json"
      title: "RubyGems publisher metadata for openid_connect"
      published: null
      accessed: "2026-12-03"
      quote: "OpenID Connect Server & Client Library"
summary: "The openid_connect gem depends on json-jwt. Its token signature algorithm and HTTPS key exchange remain unverified."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: token-signing
scope_sources:
  - url: https://rubygems.org/api/v1/gems/openid_connect.json
    title: RubyGems publisher metadata for openid_connect
    published: null
    accessed: '2026-12-03'
    quote: OpenID Connect Server & Client Library
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/openid_connect.json
    title: RubyGems publisher metadata for openid_connect
    published: null
    accessed: '2026-12-03'
    quote: OpenID Connect Server & Client Library
    id: signatures-1
  - id: registry-1
    url: https://rubygems.org/api/v2/rubygems/openid_connect/versions/2.5.0.json
    title: openid_connect 2.5.0 registry dependency declaration
    quote: '{"name":"json-jwt","requirements":">= 1.16"}'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: token-signing
    label: Ruby OpenID Connect tokens
    operation: token-signing
    plane: data
    applies_when: The Ruby OpenID Connect client or server signs or verifies tokens.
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
        version_constraint: '>= 1.16'
        applies_when: The application uses json-jwt through openid_connect to handle token signatures.
        feature: JWT signature handling
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 2.5.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: rubygems/activemodel
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/openid_connect/versions/2.5.0.json
    basis: declared
  - target: rubygems/attr_required
    constraint: ">= 1.0.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/openid_connect/versions/2.5.0.json
    basis: declared
  - target: rubygems/faraday
    constraint: ~> 2.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/openid_connect/versions/2.5.0.json
    basis: declared
  - target: rubygems/faraday-follow_redirects
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/openid_connect/versions/2.5.0.json
    basis: declared
  - target: rubygems/json-jwt
    constraint: ">= 1.16"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/openid_connect/versions/2.5.0.json
    basis: declared
  - target: rubygems/mail
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/openid_connect/versions/2.5.0.json
    basis: declared
  - target: rubygems/rack-oauth2
    constraint: ~> 2.2
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/openid_connect/versions/2.5.0.json
    basis: declared
  - target: rubygems/swd
    constraint: ~> 2.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/openid_connect/versions/2.5.0.json
    basis: declared
  - target: rubygems/tzinfo
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/openid_connect/versions/2.5.0.json
    basis: declared
  - target: rubygems/validate_url
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/openid_connect/versions/2.5.0.json
    basis: declared
  - target: rubygems/webfinger
    constraint: ~> 2.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/openid_connect/versions/2.5.0.json
    basis: declared
---

The openid_connect gem depends on json-jwt. Its token signature algorithm and HTTPS key exchange remain unverified.
