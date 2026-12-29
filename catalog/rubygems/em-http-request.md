---
schema_version: 3
description: The em-http-request gem uses EventMachine to start TLS for HTTPS requests.
description_source: https://raw.githubusercontent.com/igrigorik/em-http-request/v1.1.7/lib/em-http/http_connection.rb
latest_known_version: 1.1.7
latest_known_version_source: https://rubygems.org/api/v2/rubygems/em-http-request/versions/1.1.7.json
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The em-http-request gem uses EventMachine to start TLS for HTTPS requests.
  phase: runtime
aliases: []
registry: rubygems/em-http-request
id: em-http-request
name: EventMachine HTTP request client
kind: package
ecosystem: rubygems
vendor: EventMachine contributors
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  algorithm: null
  note: The selected TLS configuration and peer determine the result.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/igrigorik/em-http-request/v1.1.7/lib/em-http/http_connection.rb
      title: EventMachine HTTP request client upstream source
      published: null
      accessed: 2026-12-10
      quote: "@conn.start_tls(@connopts.tls) if client && client.req.ssl?"
signatures:
  status: unknown
  algorithm: null
  note: The selected TLS configuration and peer determine the result.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/igrigorik/em-http-request/v1.1.7/lib/em-http/http_connection.rb
      title: EventMachine HTTP request client upstream source
      published: null
      accessed: 2026-12-10
      quote: "@conn.start_tls(@connopts.tls) if client && client.req.ssl?"
summary: The em-http-request gem uses EventMachine to start TLS for HTTPS requests.
last_verified: 2026-12-10
confidence: primary
dependencies:
  - target: rubygems/addressable
    constraint: ">= 2.3.4"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/em-http-request/versions/1.1.7.json
    basis: declared
  - target: rubygems/cookiejar
    constraint: "!= 0.3.1"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/em-http-request/versions/1.1.7.json
    basis: declared
  - target: rubygems/em-socksify
    constraint: ">= 0.3"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/em-http-request/versions/1.1.7.json
    basis: declared
    phase: runtime
    scope: The connection invokes socksify when a SOCKS proxy is configured.
  - target: rubygems/eventmachine
    constraint: ">= 1.0.3"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/em-http-request/versions/1.1.7.json
    basis: declared
  - target: rubygems/http_parser.rb
    constraint: ">= 0.6.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/em-http-request/versions/1.1.7.json
    basis: declared
scope_sources:
  - id: em1
    url: https://raw.githubusercontent.com/igrigorik/em-http-request/v1.1.7/lib/em-http/http_connection.rb
    title: em-http-request 1.1.7 connection
    published: null
    accessed: 2026-12-29
    quote: |-
      EventMachine.bind_connect(@connopts.bind, @connopts.bind_port,
                                        @connopts.host, @connopts.port,
                                        HttpStubConnection) do |conn|
  - id: em2
    url: https://raw.githubusercontent.com/igrigorik/em-http-request/v1.1.7/lib/em-http/http_connection.rb
    title: em-http-request 1.1.7 connection
    published: null
    accessed: 2026-12-29
    quote: "@conn.start_tls(@connopts.tls) if client && client.req.ssl?"
  - id: emclient21
    url: https://raw.githubusercontent.com/igrigorik/em-http-request/v1.1.7/lib/em-http/http_client_options.rb
    title: em-http-request 1.1.7 TLS condition
    published: null
    accessed: 2026-12-29
    quote: def ssl?; @uri.scheme == "https" || @uri.port == 443; end
  - id: eminfo1
    url: https://raw.githubusercontent.com/igrigorik/em-http-request/v1.1.7/em-http-request.gemspec
    title: em-http-request 1.1.7 gem dependencies
    published: null
    accessed: 2026-12-29
    quote: s.add_dependency 'eventmachine', '>= 1.0.3'
  - id: em3
    url: https://raw.githubusercontent.com/igrigorik/em-http-request/v1.1.7/lib/em-http/http_connection.rb
    title: em-http-request 1.1.7 connection
    published: null
    accessed: 2026-12-29
    quote: |-
      if @connopts.socks_proxy?
              socksify(client.req.uri.hostname, client.req.uri.inferred_port, *@connopts.proxy[:authorization]) { start }
  - id: eminfo2
    url: https://raw.githubusercontent.com/igrigorik/em-http-request/v1.1.7/em-http-request.gemspec
    title: em-http-request 1.1.7 gem dependencies
    published: null
    accessed: 2026-12-29
    quote: s.add_dependency 'em-socksify', '>= 0.3'
headline_scope: https
scopes:
  - id: https
    label: EventMachine HTTPS requests
    operation: tls
    plane: data
    applies_when: em-http-request 1.1.7 opens an HTTPS connection and starts TLS through EventMachine.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - em1
      - em2
      - emclient21
      - eminfo1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        source_refs:
          - em1
          - em2
          - emclient21
          - eminfo1
        note: The EventMachine version and TLS configuration determine which groups the client offers.
      - role: client
        capability: signatures
        status: unknown
        source_refs:
          - em1
          - em2
          - emclient21
          - eminfo1
        note: The TLS options and the server certificate determine peer authentication.
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: client-exchange
        role: client
        capability: key_exchange
        group: tls
        target: rubygems/eventmachine
        version_constraint: ">= 1.0.3"
        applies_when: em-http-request 1.1.7 opens an HTTPS connection and starts TLS through EventMachine.
        feature: EventMachine HTTPS requests
        source_refs:
          - em1
          - em2
          - emclient21
          - eminfo1
        selection: selected
        evaluation:
          status: unresolved
          note: The EventMachine version and TLS configuration determine which groups the client offers.
      - id: client-authentication
        role: client
        capability: signatures
        group: tls
        target: rubygems/eventmachine
        version_constraint: ">= 1.0.3"
        applies_when: em-http-request 1.1.7 opens an HTTPS connection and starts TLS through EventMachine.
        feature: EventMachine HTTPS requests
        source_refs:
          - em1
          - em2
          - emclient21
          - eminfo1
        selection: selected
        evaluation:
          status: unresolved
          note: The TLS options and the server certificate determine peer authentication.
---

The em-http-request gem uses EventMachine to start TLS for HTTPS requests.
