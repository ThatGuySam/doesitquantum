---
schema_version: 3
description: This gem is a (partial) implementation of the XMLDsig specification.
description_source: https://rubygems.org/api/v1/gems/xmldsig.json
latest_known_version: 0.7.0
latest_known_version_source: https://rubygems.org/api/v1/gems/xmldsig.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-10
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
  status: not-pq
  since_version: null
  algorithm: RSA
  note: xmldsig 0.7.0 documents RSA with SHA-256 for signing and verifying XML with a caller-supplied RSA key or certificate. Callers can also provide a signing block.
  sources:
    - url: https://rubygems.org/api/v1/gems/xmldsig.json
      title: RubyGems publisher metadata for xmldsig
      published: null
      accessed: 2026-12-03
      quote: This gem is a (partial) implementation of the XMLDsig specification
    - url: https://raw.githubusercontent.com/benoist/xmldsig/v0.7.0/README.md
      title: xmldsig 0.7.0 signature algorithm
      published: null
      accessed: 2026-12-10
      quote: xmldsig-more#rsa-sha256
    - url: https://raw.githubusercontent.com/benoist/xmldsig/v0.7.0/README.md
      title: xmldsig 0.7.0 RSA example
      published: null
      accessed: 2026-12-10
      quote: OpenSSL::PKey::RSA.new
summary: "The xmldsig 0.7.0 documentation shows XML signing and verification with RSA and SHA-256. Callers can also supply a signing block."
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
    applies_when: The application signs or verifies XML with the built-in RSA method and a supplied key or certificate.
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

The xmldsig 0.7.0 documentation shows XML signing and verification with RSA and SHA-256. Callers can also supply a signing block.
