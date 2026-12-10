---
schema_version: 3
description: Net::LDAP for Ruby (also called net-ldap) implements client access for the Lightweight Directory Access Protocol.
description_source: https://rubygems.org/api/v1/gems/net-ldap.json
latest_known_version: 0.21.0
latest_known_version_source: https://rubygems.org/api/v1/gems/net-ldap.json
latest_known_version_checked: 2026-12-04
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
summary: "Check Ruby OpenSSL when LDAP TLS is enabled for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/net-ldap.json
    title: RubyGems publisher metadata for net-ldap
    published: null
    accessed: '2026-12-03'
    quote: Net::LDAP for Ruby (also called net-ldap) implements client access for the Lightweight Directory Access Protocol (LDAP), an IETF standard protocol for accessing
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/net-ldap.json
    title: RubyGems publisher metadata for net-ldap
    published: null
    accessed: '2026-12-03'
    quote: Net::LDAP for Ruby (also called net-ldap) implements client access for the Lightweight Directory Access Protocol (LDAP), an IETF standard protocol for accessing
    id: signatures-1
scopes:
  - id: tls
    label: LDAP client TLS
    operation: tls
    plane: data
    applies_when: Check Ruby OpenSSL when LDAP TLS is enabled for the effective algorithms.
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
dependencies:
  - target: rubygems/base64
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/net-ldap/versions/0.21.0.json
    basis: declared
  - target: rubygems/ostruct
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/net-ldap/versions/0.21.0.json
    basis: declared
---

Check Ruby OpenSSL when LDAP TLS is enabled for the effective algorithms.
