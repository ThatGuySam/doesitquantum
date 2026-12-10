---
schema_version: 3
description: Makes http fun.
description_source: https://rubygems.org/api/v1/gems/httparty.json
latest_known_version: 0.25.1
latest_known_version_source: https://rubygems.org/api/v1/gems/httparty.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/httparty
id: "httparty"
name: "httparty"
kind: "package"
ecosystem: "rubygems"
vendor: "jnunemaker"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Net::HTTP and Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/httparty.json"
      title: "RubyGems publisher metadata for httparty"
      published: null
      accessed: "2026-12-03"
      quote: "Makes http fun! Also, makes consuming restful web services dead easy."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Net::HTTP and Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/httparty.json"
      title: "RubyGems publisher metadata for httparty"
      published: null
      accessed: "2026-12-03"
      quote: "Makes http fun! Also, makes consuming restful web services dead easy."
summary: "Check Net::HTTP and Ruby OpenSSL for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/httparty.json
    title: RubyGems publisher metadata for httparty
    published: null
    accessed: '2026-12-03'
    quote: Makes http fun! Also, makes consuming restful web services dead easy.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/httparty.json
    title: RubyGems publisher metadata for httparty
    published: null
    accessed: '2026-12-03'
    quote: Makes http fun! Also, makes consuming restful web services dead easy.
    id: signatures-1
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: Check Net::HTTP and Ruby OpenSSL for the effective algorithms.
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
        note: Inherits from Net::HTTP and Ruby OpenSSL.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: rubygems/csv
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/httparty/versions/0.25.1.json
    basis: declared
  - target: rubygems/mini_mime
    constraint: ">= 1.0.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/httparty/versions/0.25.1.json
    basis: declared
  - target: rubygems/multi_xml
    constraint: ">= 0.5.2"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/httparty/versions/0.25.1.json
    basis: declared
---

Check Net::HTTP and Ruby OpenSSL for the effective algorithms.
