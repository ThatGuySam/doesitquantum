---
schema_version: 2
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
summary: "Check SAML assertions and XML signatures where this dependency is used."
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
    applies_when: Check SAML assertions and XML signatures where this dependency is used.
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

Check SAML assertions and XML signatures where this dependency is used.
