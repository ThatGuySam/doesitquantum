---
schema_version: 3
description: Distributed object system for Ruby.
description_source: https://rubygems.org/api/v1/gems/drb.json
latest_known_version: 2.3.2
latest_known_version_source: https://rubygems.org/api/v1/gems/drb.json
latest_known_version_checked: 2026-12-23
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
  note: With drb/ssl enabled, peers using OpenSSL 3.5 or later both get hybrid exchange by default. A custom SSLContext can set the groups.
  requires:
    - setting
  sources:
    - url: https://raw.githubusercontent.com/ruby/drb/v2.3.2/lib/drb/ssl.rb
      title: DRb 2.3.2 hybrid key exchange defaults
      published: null
      accessed: '2026-12-26'
      quote: "If both sides use OpenSSL 3.5 or later, a hybrid PQC key exchange such\n  # as X25519MLKEM768 is used by default."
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
  status: pq-opt-in
  since_version: null
  algorithm: ML-DSA
  note: Configure an ML-DSA certificate and its private key with SSLCertificate and SSLPrivateKey.
  requires:
    - setting
  sources:
    - url: https://raw.githubusercontent.com/ruby/drb/v2.3.2/lib/drb/ssl.rb
      title: DRb 2.3.2 ML-DSA certificate configuration
      published: null
      accessed: '2026-12-26'
      quote: "You can use a PQC certificate\n  # such as ML-DSA by the :SSLCertificate and :SSLPrivateKey config\n  # options."
summary: With drb/ssl enabled, two OpenSSL 3.5 or later peers use hybrid key exchange by default. ML-DSA certificates require setup.
last_verified: 2026-12-26
confidence: primary
upstream_url: https://github.com/ruby/drb
dependencies: []
---

With drb/ssl enabled, two OpenSSL 3.5 or later peers use hybrid key exchange by default. ML-DSA certificates require setup.
