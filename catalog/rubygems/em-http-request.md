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
---

The em-http-request gem uses EventMachine to start TLS for HTTPS requests.
