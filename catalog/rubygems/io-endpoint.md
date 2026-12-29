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
  phase: runtime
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
scope_sources:
  - id: io1
    url: https://raw.githubusercontent.com/socketry/io-endpoint/v0.19.0/lib/io/endpoint/ssl_endpoint.rb
    title: IO Endpoint 0.19.0 SSL endpoint
    published: null
    accessed: 2026-12-29
    quote: ::OpenSSL::SSL::SSLSocket.new(io, self.context).tap do |socket|
  - id: io2
    url: https://raw.githubusercontent.com/socketry/io-endpoint/v0.19.0/lib/io/endpoint/ssl_endpoint.rb
    title: IO Endpoint 0.19.0 SSL endpoint
    published: null
    accessed: 2026-12-29
    quote: socket = self.make_socket(@endpoint.connect)
  - id: io3
    url: https://raw.githubusercontent.com/socketry/io-endpoint/v0.19.0/lib/io/endpoint/ssl_endpoint.rb
    title: IO Endpoint 0.19.0 SSL endpoint
    published: null
    accessed: 2026-12-29
    quote: ::OpenSSL::SSL::SSLServer.new(io, self.context).tap do |server|
  - id: io4
    url: https://raw.githubusercontent.com/socketry/io-endpoint/v0.19.0/lib/io/endpoint/ssl_endpoint.rb
    title: IO Endpoint 0.19.0 SSL endpoint
    published: null
    accessed: 2026-12-29
    quote: yield self.make_server(server)
  - id: io5
    url: https://raw.githubusercontent.com/socketry/io-endpoint/v0.19.0/lib/io/endpoint/ssl_endpoint.rb
    title: IO Endpoint 0.19.0 SSL endpoint
    published: null
    accessed: 2026-12-29
    quote: def build_context(context = ::OpenSSL::SSL::SSLContext.new)
  - id: ioinfo1
    url: https://raw.githubusercontent.com/socketry/io-endpoint/v0.19.0/io-endpoint.gemspec
    title: IO Endpoint 0.19.0 gem dependencies
    published: null
    accessed: 2026-12-29
    quote: spec.add_dependency "openssl", ">= 3.3.0"
headline_scope: ssl-endpoint
scopes:
  - id: ssl-endpoint
    label: Ruby IO SSL sockets
    operation: tls
    plane: data
    applies_when: An application uses IO Endpoint 0.19.0 to connect or bind with SSLEndpoint.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - io1
      - io2
      - io3
      - io4
      - io5
      - ioinfo1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        source_refs:
          - io1
          - io2
          - io3
          - io4
          - io5
          - ioinfo1
        note: The gem requirement leaves the linked OpenSSL library, SSL context and peer groups unspecified.
      - role: client
        capability: signatures
        status: unknown
        source_refs:
          - io1
          - io2
          - io3
          - io4
          - io5
          - ioinfo1
        note: TLS authentication depends on the SSL context, certificate keys and peer settings.
      - role: server
        capability: key_exchange
        status: unknown
        source_refs:
          - io1
          - io2
          - io3
          - io4
          - io5
          - ioinfo1
        note: The gem requirement leaves the linked OpenSSL library, SSL context and peer groups unspecified.
      - role: server
        capability: signatures
        status: unknown
        source_refs:
          - io1
          - io2
          - io3
          - io4
          - io5
          - ioinfo1
        note: TLS authentication depends on the SSL context, certificate keys and peer settings.
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: client-exchange
        role: client
        capability: key_exchange
        group: tls
        target: rubygems/openssl
        version_constraint: ">= 3.3.0"
        applies_when: An application uses IO Endpoint 0.19.0 to connect or bind with SSLEndpoint.
        feature: Ruby IO SSL sockets
        source_refs:
          - io1
          - io2
          - io3
          - io4
          - io5
          - ioinfo1
        selection: selected
        evaluation:
          status: unresolved
          note: The gem requirement leaves the linked OpenSSL library, SSL context and peer groups unspecified.
      - id: client-authentication
        role: client
        capability: signatures
        group: tls
        target: rubygems/openssl
        version_constraint: ">= 3.3.0"
        applies_when: An application uses IO Endpoint 0.19.0 to connect or bind with SSLEndpoint.
        feature: Ruby IO SSL sockets
        source_refs:
          - io1
          - io2
          - io3
          - io4
          - io5
          - ioinfo1
        selection: selected
        evaluation:
          status: unresolved
          note: TLS authentication depends on the SSL context, certificate keys and peer settings.
      - id: server-exchange
        role: server
        capability: key_exchange
        group: tls
        target: rubygems/openssl
        version_constraint: ">= 3.3.0"
        applies_when: An application uses IO Endpoint 0.19.0 to connect or bind with SSLEndpoint.
        feature: Ruby IO SSL sockets
        source_refs:
          - io1
          - io2
          - io3
          - io4
          - io5
          - ioinfo1
        selection: selected
        evaluation:
          status: unresolved
          note: The gem requirement leaves the linked OpenSSL library, SSL context and peer groups unspecified.
      - id: server-authentication
        role: server
        capability: signatures
        group: tls
        target: rubygems/openssl
        version_constraint: ">= 3.3.0"
        applies_when: An application uses IO Endpoint 0.19.0 to connect or bind with SSLEndpoint.
        feature: Ruby IO SSL sockets
        source_refs:
          - io1
          - io2
          - io3
          - io4
          - io5
          - ioinfo1
        selection: selected
        evaluation:
          status: unresolved
          note: TLS authentication depends on the SSL context, certificate keys and peer settings.
---

The io-endpoint Ruby gem uses Ruby OpenSSL for its SSL endpoint sockets.
