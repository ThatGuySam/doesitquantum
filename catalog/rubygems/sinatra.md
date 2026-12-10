---
schema_version: 3
description: Sinatra is a DSL for quickly creating web applications in Ruby with minimal effort.
description_source: https://rubygems.org/api/v1/gems/sinatra.json
latest_known_version: 4.2.2
latest_known_version_source: https://rubygems.org/api/v1/gems/sinatra.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: Web DSL served through a Rack server (Puma, WEBrick etc.), which handles sockets and TLS.
aliases: []
registry: rubygems/sinatra
id: sinatra
name: sinatra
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
summary: Web DSL served through a Rack server (Puma, WEBrick etc.), which handles sockets and TLS.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/sinatra/sinatra
dependencies:
  - target: rubygems/logger
    constraint: ">= 1.6.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/sinatra/versions/4.2.2.json
    basis: declared
  - target: rubygems/mustermann
    constraint: ~> 3.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/sinatra/versions/4.2.2.json
    basis: declared
  - target: rubygems/rack
    constraint: ">= 3.0.0, < 4"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/sinatra/versions/4.2.2.json
    basis: declared
  - target: rubygems/rack-protection
    constraint: = 4.2.2
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/sinatra/versions/4.2.2.json
    basis: declared
  - target: rubygems/rack-session
    constraint: ">= 2.0.0, < 3"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/sinatra/versions/4.2.2.json
    basis: declared
  - target: rubygems/tilt
    constraint: ~> 2.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/sinatra/versions/4.2.2.json
    basis: declared
---

Web DSL served through a Rack server (Puma, WEBrick etc.), which handles sockets and TLS.
