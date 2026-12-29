---
schema_version: 3
description: Makes http fun.
description_source: https://rubygems.org/api/v1/gems/httparty.json
latest_known_version: 0.25.1
latest_known_version_source: https://rubygems.org/api/v1/gems/httparty.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/httparty
id: "httparty"
name: "httparty"
kind: "package"
ecosystem: "rubygems"
vendor: "jnunemaker"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Net::HTTP and Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/httparty.json"
      title: "RubyGems publisher metadata for httparty"
      published: null
      accessed: "2026-12-03"
      quote: "Makes http fun! Also, makes consuming restful web services dead easy."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Net::HTTP and Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/httparty.json"
      title: "RubyGems publisher metadata for httparty"
      published: null
      accessed: "2026-12-03"
      quote: "Makes http fun! Also, makes consuming restful web services dead easy."
summary: "HTTParty uses Net::HTTP for requests. The Ruby OpenSSL configuration and server determine TLS negotiation for HTTPS."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/httparty.json
    title: RubyGems publisher metadata for httparty
    published: null
    accessed: 2026-12-03
    quote: Makes http fun! Also, makes consuming restful web services dead easy.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/httparty.json
    title: RubyGems publisher metadata for httparty
    published: null
    accessed: 2026-12-03
    quote: Makes http fun! Also, makes consuming restful web services dead easy.
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/jnunemaker/httparty/main/lib/httparty/connection_adapter.rb
    title: HTTParty HTTP transport
    published: null
    accessed: 2026-12-10
    quote: Net::HTTP.new
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: HTTParty sends an HTTPS request through Net::HTTP.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from Net::HTTP and Ruby OpenSSL.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: HTTParty HTTP transport
    operation: tls
    plane: data
    applies_when: HTTPS using HTTParty’s default connection adapter.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-3
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: rubygems/net-http
        version_constraint: Provider used by the cited implementation
        applies_when: HTTPS using HTTParty’s default connection adapter.
        feature: HTTParty HTTP transport
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: rubygems/net-http
        version_constraint: Provider used by the cited implementation
        applies_when: HTTPS using HTTParty’s default connection adapter.
        feature: HTTParty HTTP transport
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: rubygems/csv
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/httparty/versions/0.25.1.json
    basis: declared
  - target: rubygems/mini_mime
    constraint: ">= 1.0.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/httparty/versions/0.25.1.json
    basis: declared
  - target: rubygems/multi_xml
    constraint: ">= 0.5.2"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/httparty/versions/0.25.1.json
    basis: declared
---

HTTParty uses Net::HTTP for requests. The Ruby OpenSSL configuration and server determine TLS negotiation for HTTPS.
