---
schema_version: 3
description: SAML IdP (Identity Provider) Library for Ruby.
description_source: https://rubygems.org/api/v1/gems/saml_idp.json
latest_known_version: 1.0.0
latest_known_version_source: https://rubygems.org/api/v1/gems/saml_idp.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: rubygems/saml_idp
dependencies:
  - target: rubygems/activesupport
    constraint: ">= 5.2"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/saml_idp/versions/1.0.0.json
    basis: declared
  - target: rubygems/builder
    constraint: ">= 3.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/saml_idp/versions/1.0.0.json
    basis: declared
  - target: rubygems/nokogiri
    constraint: ">= 1.6.2"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/saml_idp/versions/1.0.0.json
    basis: declared
  - target: rubygems/ostruct
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/saml_idp/versions/1.0.0.json
    basis: declared
  - target: rubygems/rexml
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/saml_idp/versions/1.0.0.json
    basis: declared
  - target: rubygems/xmlenc
    constraint: ">= 0.7.1"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/saml_idp/versions/1.0.0.json
    basis: declared
id: "saml_idp"
name: "saml_idp"
kind: "package"
ecosystem: "rubygems"
vendor: "saml-idp"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://rubygems.org/api/v1/gems/saml_idp.json"
      title: "RubyGems publisher metadata for saml_idp"
      published: null
      accessed: "2026-12-03"
      quote: "SAML IdP (Identity Provider) Library for Ruby"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Check SAML assertions and XML signatures."
  sources:
    - url: "https://rubygems.org/api/v1/gems/saml_idp.json"
      title: "RubyGems publisher metadata for saml_idp"
      published: null
      accessed: "2026-12-03"
      quote: "SAML IdP (Identity Provider) Library for Ruby"
summary: "The saml_idp gem issues SAML assertions. The XML signature algorithm used by the identity provider remains unverified."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: assertion-signing
scope_sources:
  - url: https://rubygems.org/api/v1/gems/saml_idp.json
    title: RubyGems publisher metadata for saml_idp
    published: null
    accessed: '2026-12-03'
    quote: SAML IdP (Identity Provider) Library for Ruby
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/saml_idp.json
    title: RubyGems publisher metadata for saml_idp
    published: null
    accessed: '2026-12-03'
    quote: SAML IdP (Identity Provider) Library for Ruby
    id: signatures-1
scopes:
  - id: assertion-signing
    label: SAML assertion issuance
    operation: assertion-signing
    plane: data
    applies_when: The Ruby identity provider issues a signed SAML assertion.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

The saml_idp gem issues SAML assertions. The XML signature algorithm used by the identity provider remains unverified.
