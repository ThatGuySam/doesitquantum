---
schema_version: 3
description: Manipulate images with minimal use of memory via ImageMagick.
description_source: https://rubygems.org/api/v1/gems/mini_magick.json
latest_known_version: 5.4.1
latest_known_version_source: https://rubygems.org/api/v1/gems/mini_magick.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: MiniMagick::Image.open accepts URLs and downloads them through Ruby's open-uri.
aliases: []
registry: rubygems/mini_magick
id: mini_magick
name: mini_magick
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
summary: MiniMagick::Image.open accepts URLs and downloads them through Ruby's open-uri.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/minimagick/minimagick
dependencies:
  - target: rubygems/logger
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/mini_magick/versions/5.4.1.json
    basis: declared
  - target: rubygems/net-http
    constraint: MiniMagick 5.4.1 Image.open with an HTTPS URL through Ruby OpenURI and Net::HTTP
    basis: inferred
    phase: runtime
    usage: possible
    source: https://raw.githubusercontent.com/minimagick/minimagick/v5.4.1/lib/mini_magick/image.rb
---

MiniMagick::Image.open accepts URLs and downloads them through Ruby's open-uri.
