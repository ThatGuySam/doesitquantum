---
schema_version: 3
description: Signet is an OAuth 1.0 / OAuth 2.0 implementation.
description_source: https://rubygems.org/api/v1/gems/signet.json
latest_known_version: 0.22.4
latest_known_version_source: https://rubygems.org/api/v1/gems/signet.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: rubygems/signet
id: "signet"
name: "signet"
kind: "package"
ecosystem: "rubygems"
vendor: "googleapis"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from the configured Ruby HTTPS transport."
  sources:
    - url: "https://rubygems.org/api/v1/gems/signet.json"
      title: "RubyGems publisher metadata for signet"
      published: null
      accessed: "2026-12-03"
      quote: "Signet is an OAuth 1.0 / OAuth 2.0 implementation."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "Signet selects HS256 for a string signing key and RS256 otherwise."
  sources:
    - url: "https://raw.githubusercontent.com/googleapis/signet/signet/v0.22.4/lib/signet/oauth_2/client.rb"
      title: Signet 0.22.4 JWT signing algorithm
      published: null
      accessed: "2026-12-15"
      quote: "signing_key.is_a?(String) ? \"HS256\" : \"RS256\""
summary: "Signet selects HS256 or RS256 for JWT assertions. HTTPS depends on the Ruby transport."
last_verified: "2026-12-15"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/signet.json
    title: RubyGems publisher metadata for signet
    published: null
    accessed: '2026-12-03'
    quote: Signet is an OAuth 1.0 / OAuth 2.0 implementation.
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/googleapis/signet/signet/v0.22.4/lib/signet/oauth_2/client.rb
    title: Signet 0.22.4 JWT signing algorithm
    published: null
    accessed: '2026-12-15'
    quote: "signing_key.is_a?(String) ? \"HS256\" : \"RS256\""
    id: signatures-1
  - id: registry-1
    url: https://rubygems.org/api/v2/rubygems/signet/versions/0.22.4.json
    title: signet 0.22.4 registry dependency declaration
    quote: '{"name":"faraday","requirements":">= 0.17.5, < 3.a"}'
    published: null
    accessed: '2026-12-15'
scopes:
  - id: tls
    label: Signet OAuth outbound HTTPS
    operation: tls
    plane: data
    applies_when: OAuth requests sent through Signet’s HTTP transport.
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
        note: Inherits from the configured Ruby HTTPS transport.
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
        version_constraint: '>= 0.17.5, < 3.a'
        applies_when: OAuth requests sent through Signet’s HTTP transport.
        feature: HTTP transport for OAuth requests
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.22.4 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: rubygems/addressable
    constraint: ~> 2.8
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/signet/versions/0.22.4.json
    basis: declared
  - target: rubygems/faraday
    constraint: ">= 0.17.5, < 3.a"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/signet/versions/0.22.4.json
    basis: declared
  - target: rubygems/jwt
    constraint: ">= 2.2.2, < 4.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/signet/versions/0.22.4.json
    basis: declared
---

Signet selects HS256 or RS256 for JWT assertions. HTTPS depends on the Ruby transport.
