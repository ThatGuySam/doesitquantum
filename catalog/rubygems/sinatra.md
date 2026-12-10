---
schema_version: 3
description: Sinatra is a DSL for quickly creating web applications in Ruby with minimal effort.
description_source: https://rubygems.org/api/v1/gems/sinatra.json
latest_known_version: 4.2.2
latest_known_version_source: https://rubygems.org/api/v1/gems/sinatra.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: Web DSL served through a Rack server (Puma, WEBrick etc.), which handles sockets and TLS.
aliases: []
registry: rubygems/sinatra
id: sinatra
name: sinatra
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
summary: Web DSL served through a Rack server (Puma, WEBrick etc.), which handles sockets and TLS.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/sinatra/sinatra
dependencies:
  - target: rubygems/logger
    constraint: ">= 1.6.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/sinatra/versions/4.2.2.json
    basis: declared
  - target: rubygems/mustermann
    constraint: ~> 3.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/sinatra/versions/4.2.2.json
    basis: declared
  - target: rubygems/rack
    constraint: ">= 3.0.0, < 4"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/sinatra/versions/4.2.2.json
    basis: declared
  - target: rubygems/rack-protection
    constraint: = 4.2.2
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/sinatra/versions/4.2.2.json
    basis: declared
  - target: rubygems/rack-session
    constraint: ">= 2.0.0, < 3"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/sinatra/versions/4.2.2.json
    basis: declared
  - target: rubygems/tilt
    constraint: ~> 2.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/sinatra/versions/4.2.2.json
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/sinatra/sinatra/v4.2.2/README.md
    title: Sinatra 4.2.2 Rack server selection
    published: null
    accessed: 2026-12-10
    quote: specify rack server/handler (default is puma)
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: Web DSL served through a Rack server (Puma, WEBrick etc.), which handles sockets and TLS.
    roles:
      - server
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: server
        capability: key_exchange
        status: unknown
        source_refs: []
      - role: server
        capability: signatures
        status: unknown
        source_refs: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: Sinatra HTTPS listener using Puma
    operation: tls
    plane: data
    applies_when: The app runs with the Puma Rack handler and configures a TLS listener on a native OpenSSL build.
    roles:
      - server
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: server
        capability: key_exchange
        group: transport
        target: rubygems/puma
        version_constraint: Sinatra 4.2.2 with an OpenSSL-enabled Puma
        applies_when: The app runs with the Puma Rack handler and configures a TLS listener on a native OpenSSL build.
        feature: Sinatra HTTPS listener using Puma
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: server
        capability: signatures
        group: transport
        target: rubygems/puma
        version_constraint: Sinatra 4.2.2 with an OpenSSL-enabled Puma
        applies_when: The app runs with the Puma Rack handler and configures a TLS listener on a native OpenSSL build.
        feature: Sinatra HTTPS listener using Puma
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

Web DSL served through a Rack server (Puma, WEBrick etc.), which handles sockets and TLS.
