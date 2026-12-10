---
schema_version: 3
description: Distributed object system for Ruby.
description_source: https://rubygems.org/api/v1/gems/drb.json
latest_known_version: 2.3.0
latest_known_version_source: https://rubygems.org/api/v1/gems/drb.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: Distributed Ruby objects over TCP/UNIX sockets, with drb/ssl using Ruby's openssl.
aliases: []
registry: rubygems/drb
id: drb
name: drb
kind: package
ecosystem: rubygems
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: pq-opt-in
  since_version: '2.3.0'
  algorithm: X25519MLKEM768
  note: The drb/ssl example configures X25519MLKEM768 through a supplied OpenSSL context. The OpenSSL build must support the group.
  requires:
    - setting
  sources:
    - url: https://raw.githubusercontent.com/ruby/drb/v2.3.0/lib/drb/ssl.rb
      title: DRb 2.3.0 SSL context configuration example
      published: null
      accessed: '2026-12-10'
      quote: ctx.groups = "X25519MLKEM768:X25519"
    - url: https://github.com/ruby/drb/releases/tag/v2.3.0
      title: DRb 2.3.0 release notes
      published: null
      accessed: '2026-12-10'
      quote: 'Added support for :SSLContext config option to use OpenSSL::SSL::SSLContext as-is.'
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Distributed Ruby objects over TCP/UNIX sockets, with drb/ssl using Ruby's openssl.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/ruby/drb
dependencies: []
---

Distributed Ruby objects over TCP/UNIX sockets, with drb/ssl using Ruby's openssl.
