---
schema_version: 3
description: WEBrick is an HTTP server toolkit that can be configured as an HTTPS server, a proxy server, and a virtual-host server.
description_source: https://rubygems.org/api/v1/gems/webrick.json
latest_known_version: 1.9.2
latest_known_version_source: https://rubygems.org/api/v1/gems/webrick.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The web server listens for HTTP and HTTPS requests and can generate self-signed certificates.
aliases: []
registry: rubygems/webrick
id: webrick
name: webrick
kind: package
ecosystem: rubygems
vendor: null
parent: null
uses_public_key_crypto: yes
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
summary: The web server listens for HTTP and HTTPS requests and can generate self-signed certificates.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/ruby/webrick
dependencies: []
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/ruby/webrick/v1.9.2/lib/webrick/ssl.rb
    title: WEBrick HTTPS listener
    published: null
    accessed: 2026-12-10
    quote: OpenSSL::SSL::SSLContext.new
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: The web server listens for HTTP and HTTPS requests and can generate self-signed certificates.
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
    label: WEBrick HTTPS listener
    operation: tls
    plane: data
    applies_when: WEBrick with SSL enabled and a configured certificate.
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
        target: rubygems/openssl
        version_constraint: Provider used by the cited implementation
        applies_when: WEBrick with SSL enabled and a configured certificate.
        feature: WEBrick HTTPS listener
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
        target: rubygems/openssl
        version_constraint: Provider used by the cited implementation
        applies_when: WEBrick with SSL enabled and a configured certificate.
        feature: WEBrick HTTPS listener
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

The web server listens for HTTP and HTTPS requests and can generate self-signed certificates.
