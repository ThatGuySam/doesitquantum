---
schema_version: 3
description: Very lightweight libcurl wrapper.
description_source: https://rubygems.org/api/v1/gems/ethon.json
latest_known_version: 0.19.2
latest_known_version_source: https://rubygems.org/api/v1/gems/ethon.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: FFI wrapper around libcurl, which performs the HTTP connections and TLS.
aliases: []
registry: rubygems/ethon
id: ethon
name: ethon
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
summary: FFI wrapper around libcurl, which performs the HTTP connections and TLS.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/typhoeus/ethon/tree/v0.19.2
dependencies:
  - target: rubygems/ffi
    constraint: ">= 1.15.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/ethon/versions/0.19.2.json
    basis: declared
  - target: rubygems/logger
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/ethon/versions/0.19.2.json
    basis: declared
---

FFI wrapper around libcurl, which performs the HTTP connections and TLS.
