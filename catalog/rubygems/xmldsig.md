---
schema_version: 3
description: This gem is a (partial) implementation of the XMLDsig specification.
description_source: https://rubygems.org/api/v1/gems/xmldsig.json
latest_known_version: 0.7.0
latest_known_version_source: https://rubygems.org/api/v1/gems/xmldsig.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: rubygems/xmldsig
dependencies:
  - target: rubygems/nokogiri
    constraint: ">= 1.6.8, < 2.0.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/xmldsig/versions/0.7.0.json
    basis: declared
id: "xmldsig"
name: "xmldsig"
kind: "package"
ecosystem: "rubygems"
vendor: "benoist"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://rubygems.org/api/v1/gems/xmldsig.json"
      title: "RubyGems publisher metadata for xmldsig"
      published: null
      accessed: "2026-12-03"
      quote: "This gem is a (partial) implementation of the XMLDsig specification"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Check XML digital signatures."
  sources:
    - url: "https://rubygems.org/api/v1/gems/xmldsig.json"
      title: "RubyGems publisher metadata for xmldsig"
      published: null
      accessed: "2026-12-03"
      quote: "This gem is a (partial) implementation of the XMLDsig specification"
summary: "Check XML digital signatures where this dependency is used."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: assertion-signing
scope_sources:
  - url: https://rubygems.org/api/v1/gems/xmldsig.json
    title: RubyGems publisher metadata for xmldsig
    published: null
    accessed: '2026-12-03'
    quote: This gem is a (partial) implementation of the XMLDsig specification
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/xmldsig.json
    title: RubyGems publisher metadata for xmldsig
    published: null
    accessed: '2026-12-03'
    quote: This gem is a (partial) implementation of the XMLDsig specification
    id: signatures-1
scopes:
  - id: assertion-signing
    label: XML signature operations
    operation: assertion-signing
    plane: data
    applies_when: Check XML digital signatures where this dependency is used.
    roles:
      - local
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

Check XML digital signatures where this dependency is used.
