---
schema_version: 2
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
---

Check Ruby OpenSSL for the effective algorithms.
