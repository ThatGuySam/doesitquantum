---
schema_version: 3
description: Curb provides Ruby bindings for libcurl.
description_source: https://rubygems.org/api/v1/gems/curb.json
latest_known_version: 1.6.0
latest_known_version_source: https://rubygems.org/api/v1/gems/curb.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/curb
id: "curb"
name: "curb"
kind: "package"
ecosystem: "rubygems"
vendor: "taf2"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from libcurl and its configured TLS backend."
  sources:
    - url: "https://rubygems.org/api/v1/gems/curb.json"
      title: "RubyGems publisher metadata for curb"
      published: null
      accessed: "2026-12-03"
      quote: "Curb (probably CUrl-RuBy or something) provides Ruby-language bindings for the libcurl(3), a fully-featured client-side URL transfer library. cURL and libcurl live at"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from libcurl and its configured TLS backend."
  sources:
    - url: "https://rubygems.org/api/v1/gems/curb.json"
      title: "RubyGems publisher metadata for curb"
      published: null
      accessed: "2026-12-03"
      quote: "Curb (probably CUrl-RuBy or something) provides Ruby-language bindings for the libcurl(3), a fully-featured client-side URL transfer library. cURL and libcurl live at"
summary: "Curb binds to libcurl. For HTTPS, the selected libcurl TLS backend and connection settings determine the handshake algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/curb.json
    title: RubyGems publisher metadata for curb
    published: null
    accessed: '2026-12-03'
    quote: Curb (probably CUrl-RuBy or something) provides Ruby-language bindings for the libcurl(3), a fully-featured client-side URL transfer library. cURL and libcurl live at
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/curb.json
    title: RubyGems publisher metadata for curb
    published: null
    accessed: '2026-12-03'
    quote: Curb (probably CUrl-RuBy or something) provides Ruby-language bindings for the libcurl(3), a fully-featured client-side URL transfer library. cURL and libcurl live at
    id: signatures-1
scopes:
  - id: tls
    label: Curb outbound HTTPS
    operation: tls
    plane: data
    applies_when: A Ruby application sends an HTTPS request with Curb.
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
        note: Inherits from libcurl and its configured TLS backend.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: curl
        target: tool/curl
        version_constraint: libcurl and active TLS backend used by Curb
        applies_when: The linked libcurl build handles TLS for the request.
        feature: libcurl HTTPS implementation
        source_refs:
          - key-exchange-1
        selection: selected
        evaluation:
          status: unresolved
          note: The Ruby binding uses libcurl, which can be built with different TLS providers.
dependencies: []
---

Curb binds to libcurl. For HTTPS, the selected libcurl TLS backend and connection settings determine the handshake algorithms.
