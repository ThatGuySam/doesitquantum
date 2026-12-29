---
schema_version: 3
description: Structure many real-time application concerns into channels over a single WebSocket connection.
description_source: https://rubygems.org/api/v1/gems/actioncable.json
latest_known_version: 8.1.4.1
latest_known_version_source: https://rubygems.org/api/v1/gems/actioncable.json
latest_known_version_checked: 2026-12-25
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/actioncable
id: "actioncable"
name: "actioncable"
kind: "package"
ecosystem: "rubygems"
vendor: "rails"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The JavaScript client passes the URL and protocols to the WebSocket adapter. Check the adapter and server for TLS settings."
  sources:
    - url: "https://rubygems.org/api/v1/gems/actioncable.json"
      title: "RubyGems publisher metadata for actioncable"
      published: null
      accessed: "2026-12-03"
      quote: "Structure many real-time application concerns into channels over a single WebSocket connection."
    - url: "https://raw.githubusercontent.com/rails/rails/v8.1.4.1/actioncable/app/javascript/action_cable/connection.js"
      title: "Rails 8.1.4.1 Action Cable connection"
      published: null
      accessed: "2026-12-25"
      quote: "this.webSocket = new adapters.WebSocket(this.consumer.url, socketProtocols)"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from configured WebSocket server and client adapters."
  sources:
    - url: "https://rubygems.org/api/v1/gems/actioncable.json"
      title: "RubyGems publisher metadata for actioncable"
      published: null
      accessed: "2026-12-03"
      quote: "Structure many real-time application concerns into channels over a single WebSocket connection."
summary: "Action Cable passes the connection URL and protocols to its WebSocket adapter. For secure WebSockets, the adapter and server determine TLS negotiation."
last_verified: "2026-12-25"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/actioncable.json
    title: RubyGems publisher metadata for actioncable
    published: null
    accessed: '2026-12-03'
    quote: Structure many real-time application concerns into channels over a single WebSocket connection.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/actioncable.json
    title: RubyGems publisher metadata for actioncable
    published: null
    accessed: '2026-12-03'
    quote: Structure many real-time application concerns into channels over a single WebSocket connection.
    id: signatures-1
  - id: implementation
    url: https://raw.githubusercontent.com/rails/rails/v8.1.4.1/actioncable/app/javascript/action_cable/connection.js
    title: Rails 8.1.4.1 Action Cable connection
    published: null
    accessed: '2026-12-25'
    quote: "this.webSocket = new adapters.WebSocket(this.consumer.url, socketProtocols)"
scopes:
  - id: tls
    label: WebSocket transport
    operation: tls
    plane: data
    applies_when: An Action Cable client connects to the server over a secure WebSocket.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - implementation
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: The JavaScript client passes the URL and protocols to the WebSocket adapter. Check the adapter and server for TLS settings.
        source_refs:
          - implementation
          - key-exchange-1
      - role: server
        capability: key_exchange
        status: unknown
        note: Inherits from configured WebSocket server and client adapters.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: rubygems/actionpack
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actioncable/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/activesupport
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actioncable/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/nio4r
    constraint: ~> 2.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actioncable/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/websocket-driver
    constraint: ">= 0.6.1"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actioncable/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/zeitwerk
    constraint: ~> 2.6
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actioncable/versions/8.1.4.1.json
    basis: declared
---

Action Cable passes the connection URL and protocols to its WebSocket adapter. For secure WebSockets, the adapter and server determine TLS negotiation.
