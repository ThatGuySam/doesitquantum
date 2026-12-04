---
schema_version: 1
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
  since_version: "4.1.0"
  algorithm: "ML-DSA"
  note: "Configure signed gems and a compatible provider and signing key."
  sources:
    - url: "https://github.com/ruby/rubygems/releases/tag/v4.1.0"
      title: "ruby/rubygems v4.1.0 release notes"
      published: "2026-11-16"
      accessed: "2026-12-03"
      quote: "Add PQC ML-DSA support for cryptographically signed gems workflow."
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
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
---

Check the recorded algorithm, minimum version and provider for the feature you use.

## Official statements

- [RubyGems 4.1.0 release notes](<https://github.com/ruby/rubygems/releases/tag/v4.1.0>) · 2026-11-16
