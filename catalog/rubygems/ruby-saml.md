---
schema_version: 3
description: SAML Ruby toolkit.
description_source: https://rubygems.org/api/v1/gems/ruby-saml.json
latest_known_version: 1.18.1
latest_known_version_source: https://rubygems.org/api/v1/gems/ruby-saml.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: rubygems/ruby-saml
id: "ruby-saml"
name: "ruby-saml"
kind: "package"
ecosystem: "rubygems"
vendor: "SAML-Toolkits"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Check XML encryption."
  sources:
    - url: "https://rubygems.org/api/v1/gems/ruby-saml.json"
      title: "RubyGems publisher metadata for ruby-saml"
      published: null
      accessed: "2026-12-03"
      quote: "SAML Ruby toolkit. Add SAML support to your Ruby software using this library"
signatures:
  status: not-pq
  since_version: null
  algorithm: RSA
  note: The shipped XML signature methods include RSA with SHA-256.
  sources:
    - url: https://raw.githubusercontent.com/saml-toolkits/ruby-saml/master/lib/xml_security.rb
      title: raw.githubusercontent.com · xml_security.rb
      published: null
      accessed: 2026-12-03
      quote: RSA_SHA256
    - url: https://raw.githubusercontent.com/saml-toolkits/ruby-saml/v1.18.1/lib/xml_security.rb
      title: Upstream signature implementation
      published: null
      accessed: 2026-12-10
      quote: RSA_SHA256
summary: "The ruby-saml toolkit supports RSA with SHA-256 for XML signatures. The XML encryption algorithm remains unverified."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: file-encryption
scope_sources:
  - url: https://rubygems.org/api/v1/gems/ruby-saml.json
    title: RubyGems publisher metadata for ruby-saml
    published: null
    accessed: '2026-12-03'
    quote: SAML Ruby toolkit. Add SAML support to your Ruby software using this library
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/saml-toolkits/ruby-saml/master/lib/xml_security.rb
    title: raw.githubusercontent.com · xml_security.rb
    published: null
    accessed: '2026-12-03'
    quote: RSA_SHA256
    id: signatures-1
scopes:
  - id: file-encryption
    label: Local JOSE or XML crypto
    operation: file-encryption
    plane: at-rest
    applies_when: The application uses ruby-saml to process XML signatures on SAML data.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: Shipped XML signature constants use classical algorithms.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: rubygems/nokogiri
    constraint: ">= 1.13.10"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/ruby-saml/versions/1.18.1.json
    basis: declared
  - target: rubygems/rexml
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/ruby-saml/versions/1.18.1.json
    basis: declared
---

The ruby-saml toolkit supports RSA with SHA-256 for XML signatures. The XML encryption algorithm remains unverified.
