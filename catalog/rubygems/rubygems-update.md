---
schema_version: 3
description: This package updates RubyGems, the tool for installing and managing Ruby packages.
description_source: https://rubygems.org/api/v1/gems/rubygems-update.json
latest_known_version: 4.1.4
latest_known_version_source: https://rubygems.org/api/v1/gems/rubygems-update.json
latest_known_version_checked: 2026-12-23
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: rubygems/rubygems-update
id: "rubygems-update"
name: "rubygems-update"
kind: "package"
ecosystem: "rubygems"
vendor: "ruby"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Ruby OpenSSL for HTTPS."
  sources:
    - url: "https://rubygems.org/api/v1/gems/rubygems-update.json"
      title: "RubyGems publisher metadata for rubygems-update"
      published: null
      accessed: "2026-12-03"
      quote: "A package (also known as a library) contains a set of functionality that can be invoked by a Ruby program, such as"
signatures:
  status: "pq-opt-in"
  requires: [flag]
  since_version: "4.1.0"
  algorithm: "ML-DSA"
  note: "Configure signed gems and a compatible provider and signing key."
  sources:
    - url: "https://github.com/ruby/rubygems/releases/tag/v4.1.0"
      title: "ruby/rubygems v4.1.0 release notes"
      published: "2026-11-16"
      accessed: "2026-12-03"
      quote: "Add PQC ML-DSA support for cryptographically signed gems workflow."
    - url: "https://raw.githubusercontent.com/ruby/rubygems/v4.1.0/lib/rubygems/security.rb"
      title: "RubyGems 4.1.0 gem cert key selection"
      published: null
      accessed: "2026-12-28"
      quote: "--key-algorithm ALGORITHM    Select key algorithm for --build from #                                      RSA, DSA, EC, ML-DSA-44, ML-DSA-65, #                                      or ML-DSA-87. Defaults to RSA."
summary: "RubyGems 4.1.0 can sign gems with an ML-DSA key and a compatible provider. Ruby OpenSSL handles HTTPS separately."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "github.com/ruby"
statements:
  - url: "https://github.com/ruby/rubygems/releases/tag/v4.1.0"
    title: "RubyGems 4.1.0 release notes"
    published: "2026-11-16"
    accessed: "2026-12-03"
    quote: "Rubygems: Add PQC ML-DSA support for cryptographically signed gems workflow."
    publisher: "RubyGems"
    kind: "release-notes"
headline_scope: package-signing
scope_sources:
  - url: https://rubygems.org/api/v1/gems/rubygems-update.json
    title: RubyGems publisher metadata for rubygems-update
    published: null
    accessed: '2026-12-03'
    quote: A package (also known as a library) contains a set of functionality that can be invoked by a Ruby program, such as
    id: key-exchange-1
  - url: https://github.com/ruby/rubygems/releases/tag/v4.1.0
    title: ruby/rubygems v4.1.0 release notes
    published: '2026-11-16'
    accessed: '2026-12-03'
    quote: Add PQC ML-DSA support for cryptographically signed gems workflow.
    id: signatures-1
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/ruby/rubygems/v4.1.0/lib/rubygems/security.rb"
    title: "RubyGems 4.1.0 gem cert key selection"
    published: null
    accessed: "2026-12-28"
    quote: "--key-algorithm ALGORITHM    Select key algorithm for --build from #                                      RSA, DSA, EC, ML-DSA-44, ML-DSA-65, #                                      or ML-DSA-87. Defaults to RSA."
scopes:
  - id: package-signing
    label: RubyGems package signing
    operation: package-signing
    plane: update
    applies_when: The explicitly configured gem signature operation on supporting RubyGems and OpenSSL versions.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Configure signed gems and a compatible provider and signing key.
        basis: primary
        since_version: 4.1.0
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-setup
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies: []
---

RubyGems 4.1.0 can sign gems with an ML-DSA key and a compatible provider. Ruby OpenSSL handles HTTPS separately.

## Official statements

- [RubyGems 4.1.0 release notes](<https://github.com/ruby/rubygems/releases/tag/v4.1.0>) · 2026-11-16
