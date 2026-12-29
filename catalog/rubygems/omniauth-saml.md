---
schema_version: 3
description: A generic SAML strategy for OmniAuth.
description_source: https://rubygems.org/api/v1/gems/omniauth-saml.json
latest_known_version: 2.2.5
latest_known_version_source: https://rubygems.org/api/v1/gems/omniauth-saml.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/omniauth-saml
id: "omniauth-saml"
name: "omniauth-saml"
kind: "package"
ecosystem: "rubygems"
vendor: "omniauth"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from ruby-saml."
  sources:
    - url: "https://rubygems.org/api/v1/gems/omniauth-saml.json"
      title: "RubyGems publisher metadata for omniauth-saml"
      published: null
      accessed: "2026-12-03"
      quote: "A generic SAML strategy for OmniAuth."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from ruby-saml."
  sources:
    - url: "https://rubygems.org/api/v1/gems/omniauth-saml.json"
      title: "RubyGems publisher metadata for omniauth-saml"
      published: null
      accessed: "2026-12-03"
      quote: "A generic SAML strategy for OmniAuth."
summary: "The OmniAuth SAML strategy depends on ruby-saml for assertion processing. The selected XML signature algorithm remains unverified."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: assertion-signing
scope_sources:
  - url: https://rubygems.org/api/v1/gems/omniauth-saml.json
    title: RubyGems publisher metadata for omniauth-saml
    published: null
    accessed: '2026-12-03'
    quote: A generic SAML strategy for OmniAuth.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/omniauth-saml.json
    title: RubyGems publisher metadata for omniauth-saml
    published: null
    accessed: '2026-12-03'
    quote: A generic SAML strategy for OmniAuth.
    id: signatures-1
  - id: registry-1
    url: https://rubygems.org/api/v2/rubygems/omniauth-saml/versions/2.2.5.json
    title: omniauth-saml 2.2.5 registry dependency declaration
    quote: '{"name":"ruby-saml","requirements":"~> 1.18"}'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: assertion-signing
    label: OmniAuth SAML assertion verification
    operation: assertion-signing
    plane: data
    applies_when: OmniAuth verifies a SAML assertion during sign-in.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: requirement-1
        role: local
        capability: signatures
        group: ruby-saml
        target: rubygems/ruby-saml
        version_constraint: ~> 1.18
        applies_when: The strategy calls ruby-saml to process the signed assertion.
        feature: SAML assertion handling implementation
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 2.2.5 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: rubygems/omniauth
    constraint: ~> 2.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/omniauth-saml/versions/2.2.5.json
    basis: declared
  - target: rubygems/ruby-saml
    constraint: ~> 1.18
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/omniauth-saml/versions/2.2.5.json
    basis: declared
---

The OmniAuth SAML strategy depends on ruby-saml for assertion processing. The selected XML signature algorithm remains unverified.
