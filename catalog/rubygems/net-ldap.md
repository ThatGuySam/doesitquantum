---
schema_version: 2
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
    quote: Net::LDAP for Ruby (also called net-ldap) implements client access for the Lightweight Directory Access Protocol (LDAP), an IETF standard protocol
      for accessing
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/net-ldap.json
    title: RubyGems publisher metadata for net-ldap
    published: null
    accessed: '2026-12-03'
    quote: Net::LDAP for Ruby (also called net-ldap) implements client access for the Lightweight Directory Access Protocol (LDAP), an IETF standard protocol
      for accessing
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
---

Check Ruby OpenSSL when LDAP TLS is enabled for the effective algorithms.
