---
schema_version: 3
description: "RestClient sends HTTP requests to REST services from Ruby."
description_source: https://rubygems.org/api/v1/gems/rest-client.json
latest_known_version: 2.1.0
latest_known_version_source: https://rubygems.org/api/v1/gems/rest-client.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: HTTP/REST client built on Ruby's Net::HTTP, which opens the connections and performs TLS via openssl.
aliases: []
registry: rubygems/rest-client
id: rest-client
name: rest-client
kind: package
ecosystem: rubygems
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: HTTP/REST client built on Ruby's Net::HTTP, which opens the connections and performs TLS via openssl.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/rest-client/rest-client
dependencies:
  - target: rubygems/ffi
    constraint: ~> 1.9
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rest-client/versions/2.1.0.json
    basis: declared
  - target: rubygems/http-accept
    constraint: ">= 1.7.0, < 2.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rest-client/versions/2.1.0.json
    basis: declared
  - target: rubygems/http-cookie
    constraint: ">= 1.0.2, < 2.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rest-client/versions/2.1.0.json
    basis: declared
  - target: rubygems/mime-types
    constraint: ">= 1.16, < 4.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rest-client/versions/2.1.0.json
    basis: declared
  - target: rubygems/netrc
    constraint: ~> 0.8
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rest-client/versions/2.1.0.json
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/rest-client/rest-client/v2.1.0/lib/restclient/request.rb
    title: RestClient HTTP transport
    published: null
    accessed: 2026-12-10
    quote: Net::HTTP.new
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: HTTP/REST client built on Ruby's Net::HTTP, which opens the connections and performs TLS via openssl.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        source_refs: []
      - role: client
        capability: signatures
        status: unknown
        source_refs: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: RestClient HTTP transport
    operation: tls
    plane: data
    applies_when: HTTPS requests on the normal Net::HTTP transport path.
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
        target: rubygems/net-http
        version_constraint: Provider used by the cited implementation
        applies_when: HTTPS requests on the normal Net::HTTP transport path.
        feature: RestClient HTTP transport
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
        target: rubygems/net-http
        version_constraint: Provider used by the cited implementation
        applies_when: HTTPS requests on the normal Net::HTTP transport path.
        feature: RestClient HTTP transport
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

HTTP/REST client built on Ruby's Net::HTTP, which opens the connections and performs TLS via openssl.
