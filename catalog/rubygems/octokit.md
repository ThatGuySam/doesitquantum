---
schema_version: 3
description: Simple wrapper for the GitHub API.
description_source: https://rubygems.org/api/v1/gems/octokit.json
latest_known_version: 10.0.0
latest_known_version_source: https://rubygems.org/api/v1/gems/octokit.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares faraday, a networking dependency that can perform requests when used.
aliases: []
registry: rubygems/octokit
id: octokit
name: octokit
kind: package
ecosystem: rubygems
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The manifest declares faraday, a networking dependency that can perform requests when used.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/octokit/octokit.rb
dependencies:
  - target: rubygems/faraday
    constraint: ">= 1, < 3"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/octokit/versions/10.0.0.json
    basis: declared
  - target: rubygems/sawyer
    constraint: ~> 0.9
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/octokit/versions/10.0.0.json
    basis: declared
---

The manifest declares faraday, a networking dependency that can perform requests when used.
