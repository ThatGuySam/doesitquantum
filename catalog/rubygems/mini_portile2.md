---
schema_version: 3
description: Simple autoconf and cmake builder for developers.
description_source: https://rubygems.org/api/v1/gems/mini_portile2.json
latest_known_version: 2.8.9
latest_known_version_source: https://rubygems.org/api/v1/gems/mini_portile2.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: During a build, MiniPortile downloads configured source archives when they are missing locally.
  phase: build
aliases: []
registry: rubygems/mini_portile2
dependencies: []
id: "mini_portile2"
name: "mini_portile2"
kind: "package"
ecosystem: "rubygems"
vendor: "flavorjones"
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: Recipes supply the source URLs. Depending on the URL and proxy, the download can use HTTP, HTTPS or FTP.
  sources:
    - url: https://raw.githubusercontent.com/flavorjones/mini_portile/v2.8.9/lib/mini_portile2/mini_portile.rb
      title: mini_portile2 2.8.9 network behavior
      accessed: 2026-12-10
      published: null
      quote: OpenURI.open_uri(url, 'rb', params) do |io|
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Public-key authentication for this path has not been assessed.
  sources: []
summary: During a build, MiniPortile downloads configured source archives when they are missing locally.
last_verified: 2026-12-10
confidence: "primary"
---

During a build, MiniPortile downloads configured source archives when they are missing locally.

Recipes supply the source URLs. Depending on the URL and proxy, the download can use HTTP, HTTPS or FTP.
