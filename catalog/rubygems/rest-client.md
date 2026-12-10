---
schema_version: 3
description: null
description_source: null
latest_known_version: 2.1.0
latest_known_version_source: https://rubygems.org/api/v1/gems/rest-client.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: HTTP/REST client built on Ruby's Net::HTTP, which opens the connections and performs TLS via openssl.
aliases: []
registry: rubygems/rest-client
id: rest-client
name: rest-client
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
summary: HTTP/REST client built on Ruby's Net::HTTP, which opens the connections and performs TLS via openssl.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/rest-client/rest-client
dependencies:
  - target: rubygems/ffi
    constraint: ~> 1.9
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rest-client/versions/2.1.0.json
    basis: declared
  - target: rubygems/http-accept
    constraint: ">= 1.7.0, < 2.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rest-client/versions/2.1.0.json
    basis: declared
  - target: rubygems/http-cookie
    constraint: ">= 1.0.2, < 2.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rest-client/versions/2.1.0.json
    basis: declared
  - target: rubygems/mime-types
    constraint: ">= 1.16, < 4.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rest-client/versions/2.1.0.json
    basis: declared
  - target: rubygems/netrc
    constraint: ~> 0.8
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rest-client/versions/2.1.0.json
    basis: declared
---

HTTP/REST client built on Ruby's Net::HTTP, which opens the connections and performs TLS via openssl.
