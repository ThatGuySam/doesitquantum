---
schema_version: 3
description: The io-endpoint Ruby gem uses Ruby OpenSSL for its SSL endpoint sockets.
description_source: https://raw.githubusercontent.com/socketry/io-endpoint/main/lib/io/endpoint/ssl_endpoint.rb
latest_known_version: 0.19.0
latest_known_version_source: https://rubygems.org/api/v1/gems/io-endpoint.json
latest_known_version_checked: 2026-12-13
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The io-endpoint Ruby gem uses Ruby OpenSSL for its SSL endpoint sockets.
aliases: []
registry: rubygems/io-endpoint
id: io-endpoint
name: Ruby IO Endpoint
kind: package
ecosystem: rubygems
vendor: Socketry
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  algorithm: null
  note: The selected TLS configuration and peer determine the result.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/socketry/io-endpoint/main/lib/io/endpoint/ssl_endpoint.rb
      title: Ruby IO Endpoint upstream source
      published: null
      accessed: 2026-12-10
      quote: ::OpenSSL::SSL::SSLSocket.new(io, self.context)
signatures:
  status: unknown
  algorithm: null
  note: The selected TLS configuration and peer determine the result.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/socketry/io-endpoint/main/lib/io/endpoint/ssl_endpoint.rb
      title: Ruby IO Endpoint upstream source
      published: null
      accessed: 2026-12-10
      quote: ::OpenSSL::SSL::SSLSocket.new(io, self.context)
summary: The io-endpoint Ruby gem uses Ruby OpenSSL for its SSL endpoint sockets.
last_verified: 2026-12-10
confidence: primary
dependencies:
  - target: rubygems/openssl
    constraint: ">= 3.3.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/io-endpoint/versions/0.19.0.json
    basis: declared
  - target: rubygems/openssl
    basis: declared
    phase: runtime
    usage: possible
    constraint: SSL endpoint client and server sockets using the installed Ruby OpenSSL gem
    source: https://raw.githubusercontent.com/socketry/io-endpoint/main/lib/io/endpoint/ssl_endpoint.rb
---

The io-endpoint Ruby gem uses Ruby OpenSSL for its SSL endpoint sockets.
