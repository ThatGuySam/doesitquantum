---
schema_version: 3
description: HTTP client api for Ruby.
description_source: https://rubygems.org/api/v1/gems/net-http.json
latest_known_version: 0.11.1
latest_known_version_source: https://rubygems.org/api/v1/gems/net-http.json
latest_known_version_checked: 2026-12-30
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
  note: "Ruby tests X25519MLKEM768 with ML-DSA-65 certificates on both peers in 0.11.0. The 0.11.1 test requires OpenSSL 3.5, the openssl gem 4.0 and a successful loopback handshake. Actual connections depend on Ruby OpenSSL and the peer."
  sources:
    - url: "https://raw.githubusercontent.com/ruby/net-http/v0.11.1/lib/net/http.rb"
      title: "raw.githubusercontent.com · http.rb"
      published: null
      accessed: "2026-12-21"
      quote: "s = OpenSSL::SSL::SSLSocket.new(s, @ssl_context)"
    - url: "https://github.com/ruby/net-http/releases/tag/v0.11.0"
      title: "Ruby net-http 0.11.0 release notes"
      published: null
      accessed: "2026-12-13"
      quote: "Describe Net::HTTP#key for any PKey and test TLS with ML-KEM and ML-DSA"
    - url: "https://github.com/ruby/net-http/pull/396"
      title: "Ruby net-http TLS test for client and server certificates"
      published: null
      accessed: "2026-12-13"
      quote: "The second commit adds a TLS test with an X25519MLKEM768 key exchange and ML-DSA-65 certificates on both the server and the client."
    - url: https://raw.githubusercontent.com/ruby/net-http/v0.11.1/test/net/http/test_https.rb
      title: "net-http 0.11.1 HTTPS test prerequisites"
      published: null
      accessed: 2026-12-30
      quote: "ML-KEM and ML-DSA need OpenSSL 3.5 and the openssl gem 4.0"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Ruby tests X25519MLKEM768 with ML-DSA-65 certificates on both peers in 0.11.0. The 0.11.1 test requires OpenSSL 3.5, the openssl gem 4.0 and a successful loopback handshake. Actual connections depend on Ruby OpenSSL and the peer."
  sources:
    - url: "https://raw.githubusercontent.com/ruby/net-http/v0.11.1/lib/net/http.rb"
      title: "raw.githubusercontent.com · http.rb"
      published: null
      accessed: "2026-12-21"
      quote: "s = OpenSSL::SSL::SSLSocket.new(s, @ssl_context)"
    - url: "https://github.com/ruby/net-http/pull/396"
      title: "Ruby net-http TLS test for client and server certificates"
      published: null
      accessed: "2026-12-13"
      quote: "The second commit adds a TLS test with an X25519MLKEM768 key exchange and ML-DSA-65 certificates on both the server and the client."
    - url: https://raw.githubusercontent.com/ruby/net-http/v0.11.1/test/net/http/test_https.rb
      title: "net-http 0.11.1 HTTPS test prerequisites"
      published: null
      accessed: 2026-12-30
      quote: "ML-KEM and ML-DSA need OpenSSL 3.5 and the openssl gem 4.0"
summary: "Net::HTTP 0.11.0 tests X25519MLKEM768 with ML-DSA-65 certificates on both peers. Actual HTTPS connections depend on Ruby OpenSSL and the server."
last_verified: "2026-12-30"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/ruby/net-http/v0.11.1/lib/net/http.rb
    title: raw.githubusercontent.com · http.rb
    published: null
    accessed: '2026-12-21'
    quote: "s = OpenSSL::SSL::SSLSocket.new(s, @ssl_context)"
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/ruby/net-http/v0.11.1/lib/net/http.rb
    title: raw.githubusercontent.com · http.rb
    published: null
    accessed: '2026-12-21'
    quote: "s = OpenSSL::SSL::SSLSocket.new(s, @ssl_context)"
    id: signatures-1
scopes:
  - id: tls
    label: Net::HTTP outbound HTTPS
    operation: tls
    plane: data
    applies_when: The Ruby application sends an HTTPS request using Net::HTTP.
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
        note: Ruby tests X25519MLKEM768 with ML-DSA-65 certificates on both peers in 0.11.0. The 0.11.1 test requires OpenSSL 3.5, the openssl gem 4.0 and a successful loopback handshake. Actual connections depend on Ruby OpenSSL and the peer.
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
        applies_when: Net::HTTP creates an SSL socket with the Ruby OpenSSL context for the connection.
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
    source: https://rubygems.org/api/v2/rubygems/net-http/versions/0.11.1.json
    basis: declared
  - target: rubygems/uri
    constraint: ">= 0.11.1"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/net-http/versions/0.11.1.json
    basis: declared
---

Net::HTTP 0.11.0 tests X25519MLKEM768 with ML-DSA-65 certificates on both peers. Actual HTTPS connections depend on Ruby OpenSSL and the server.
