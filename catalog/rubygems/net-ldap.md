---
schema_version: 3
description: Net::LDAP for Ruby (also called net-ldap) implements client access for the Lightweight Directory Access Protocol.
description_source: https://rubygems.org/api/v1/gems/net-ldap.json
latest_known_version: 0.22.0
latest_known_version_source: https://rubygems.org/api/v1/gems/net-ldap.json
latest_known_version_checked: 2026-12-19
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/net-ldap
id: "net-ldap"
name: "net-ldap"
kind: "package"
ecosystem: "rubygems"
vendor: "ruby-ldap"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Ruby OpenSSL when LDAP TLS is enabled."
  sources:
    - url: "https://rubygems.org/api/v1/gems/net-ldap.json"
      title: "RubyGems publisher metadata for net-ldap"
      published: null
      accessed: "2026-12-03"
      quote: "Net::LDAP for Ruby (also called net-ldap) implements client access for the Lightweight Directory Access Protocol (LDAP), an IETF standard protocol for accessing"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Ruby OpenSSL when LDAP TLS is enabled."
  sources:
    - url: "https://rubygems.org/api/v1/gems/net-ldap.json"
      title: "RubyGems publisher metadata for net-ldap"
      published: null
      accessed: "2026-12-03"
      quote: "Net::LDAP for Ruby (also called net-ldap) implements client access for the Lightweight Directory Access Protocol (LDAP), an IETF standard protocol for accessing"
summary: "Net::LDAP uses Ruby OpenSSL for TLS connections. The configured SSL socket and LDAP server determine the negotiated algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/net-ldap.json
    title: RubyGems publisher metadata for net-ldap
    published: null
    accessed: 2026-12-03
    quote: Net::LDAP for Ruby (also called net-ldap) implements client access for the Lightweight Directory Access Protocol (LDAP), an IETF standard protocol for accessing
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/net-ldap.json
    title: RubyGems publisher metadata for net-ldap
    published: null
    accessed: 2026-12-03
    quote: Net::LDAP for Ruby (also called net-ldap) implements client access for the Lightweight Directory Access Protocol (LDAP), an IETF standard protocol for accessing
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/ruby-ldap/ruby-net-ldap/v0.21.0/lib/net/ldap/connection.rb
    title: Ruby LDAP TLS transport
    published: null
    accessed: 2026-12-10
    quote: OpenSSL::SSL::SSLSocket.new
scopes:
  - id: tls
    label: LDAP client TLS
    operation: tls
    plane: data
    applies_when: The Ruby LDAP client connects to the directory server with TLS enabled.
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
        note: Inherits from Ruby OpenSSL when LDAP TLS is enabled.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: Ruby LDAP TLS transport
    operation: tls
    plane: data
    applies_when: LDAP using simple TLS or after STARTTLS.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-3
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: rubygems/openssl
        version_constraint: Provider used by the cited implementation
        applies_when: LDAP using simple TLS or after STARTTLS.
        feature: Ruby LDAP TLS transport
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: rubygems/openssl
        version_constraint: Provider used by the cited implementation
        applies_when: LDAP using simple TLS or after STARTTLS.
        feature: Ruby LDAP TLS transport
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: rubygems/base64
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/net-ldap/versions/0.22.0.json
    basis: declared
  - target: rubygems/ostruct
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/net-ldap/versions/0.22.0.json
    basis: declared
---

Net::LDAP uses Ruby OpenSSL for TLS connections. The configured SSL socket and LDAP server determine the negotiated algorithms.
