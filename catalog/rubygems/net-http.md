---
schema_version: 3
description: HTTP client api for Ruby.
description_source: https://rubygems.org/api/v1/gems/net-http.json
latest_known_version: 0.10.0
latest_known_version_source: https://rubygems.org/api/v1/gems/net-http.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/net-http
id: "net-http"
name: "net-http"
kind: "package"
ecosystem: "rubygems"
vendor: "ruby"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Ruby OpenSSL."
  sources:
    - url: "https://raw.githubusercontent.com/ruby/net-http/master/lib/net/http.rb"
      title: "raw.githubusercontent.com · http.rb"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSL::SSL::SSLSocket.new"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Ruby OpenSSL."
  sources:
    - url: "https://raw.githubusercontent.com/ruby/net-http/master/lib/net/http.rb"
      title: "raw.githubusercontent.com · http.rb"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSL::SSL::SSLSocket.new"
summary: "Check Ruby OpenSSL for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/ruby/net-http/master/lib/net/http.rb
    title: raw.githubusercontent.com · http.rb
    published: null
    accessed: '2026-12-03'
    quote: OpenSSL::SSL::SSLSocket.new
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/ruby/net-http/master/lib/net/http.rb
    title: raw.githubusercontent.com · http.rb
    published: null
    accessed: '2026-12-03'
    quote: OpenSSL::SSL::SSLSocket.new
    id: signatures-1
scopes:
  - id: tls
    label: Net::HTTP outbound HTTPS
    operation: tls
    plane: data
    applies_when: Check Ruby OpenSSL for the effective algorithms.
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
        note: Inherits from Ruby OpenSSL.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: openssl
        target: rubygems/openssl
        version_constraint: Installed Ruby/OpenSSL gem and loaded TLS library
        applies_when: Check Ruby OpenSSL for the effective algorithms.
        feature: Ruby OpenSSL TLS context
        source_refs:
          - key-exchange-1
        selection: selected
        evaluation:
          status: unresolved
          note: Check the linked library and groups selected by this build.
dependencies:
  - target: rubygems/net-protocol
    constraint: ">= 0.3.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/net-http/versions/0.10.0.json
    basis: declared
  - target: rubygems/uri
    constraint: ">= 0.11.1"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/net-http/versions/0.10.0.json
    basis: declared
---

Check Ruby OpenSSL for the effective algorithms.
