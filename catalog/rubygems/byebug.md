---
schema_version: 3
description: Byebug is a Ruby debugger.
description_source: https://rubygems.org/api/v1/gems/byebug.json
latest_known_version: 13.0.0
latest_known_version_source: https://rubygems.org/api/v1/gems/byebug.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: Debugger that also offers a remote debugging server/client over TCP (Byebug.start_server, byebug -R).
aliases: []
registry: rubygems/byebug
id: byebug
name: byebug
kind: package
ecosystem: rubygems
vendor: null
parent: null
uses_public_key_crypto: no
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
summary: Debugger that also offers a remote debugging server/client over TCP (Byebug.start_server, byebug -R).
last_verified: 2026-12-24
confidence: unverified
upstream_url: https://github.com/deivid-rodriguez/byebug
dependencies:
  - target: rubygems/reline
    constraint: ">= 0.6.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/byebug/versions/13.0.0.json
    basis: declared
---

Debugger that also offers a remote debugging server/client over TCP (Byebug.start_server, byebug -R).

The [Byebug 13.0.0 remote server](https://raw.githubusercontent.com/deivid-rodriguez/byebug/v13.0.0/lib/byebug/remote/server.rb), accessed 2026-12-24, opens its listener with `server = TCPServer.new(host, port)`.
