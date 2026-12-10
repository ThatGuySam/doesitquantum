---
schema_version: 3
description: Gives something like the functionality of libwww-perl (LWP) in Ruby.
description_source: https://rubygems.org/api/v1/gems/httpclient.json
latest_known_version: 2.11.0
latest_known_version_source: https://rubygems.org/api/v1/gems/httpclient.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/httpclient
id: "httpclient"
name: "httpclient"
kind: "package"
ecosystem: "rubygems"
vendor: "nahi"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/httpclient.json"
      title: "RubyGems publisher metadata for httpclient"
      published: null
      accessed: "2026-12-03"
      quote: "gives something like the functionality of libwww-perl (LWP) in Ruby"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/httpclient.json"
      title: "RubyGems publisher metadata for httpclient"
      published: null
      accessed: "2026-12-03"
      quote: "gives something like the functionality of libwww-perl (LWP) in Ruby"
summary: "Check Ruby OpenSSL for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/httpclient.json
    title: RubyGems publisher metadata for httpclient
    published: null
    accessed: '2026-12-03'
    quote: gives something like the functionality of libwww-perl (LWP) in Ruby
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/httpclient.json
    title: RubyGems publisher metadata for httpclient
    published: null
    accessed: '2026-12-03'
    quote: gives something like the functionality of libwww-perl (LWP) in Ruby
    id: signatures-1
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: Check Ruby OpenSSL for the effective algorithms.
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
        note: Inherits from Ruby OpenSSL.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: rubygems/mutex_m
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/httpclient/versions/2.11.0.json
    basis: declared
---

Check Ruby OpenSSL for the effective algorithms.
