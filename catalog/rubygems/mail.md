---
schema_version: 3
description: A really Ruby Mail handler.
description_source: https://rubygems.org/api/v1/gems/mail.json
latest_known_version: 2.9.1
latest_known_version_source: https://rubygems.org/api/v1/gems/mail.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/mail
id: "mail"
name: "mail"
kind: "package"
ecosystem: "rubygems"
vendor: "mikel"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: pq-opt-in
  since_version: null
  algorithm: X25519MLKEM768
  note: For SMTP, enable TLS or require STARTTLS and use a Ruby OpenSSL build linked against OpenSSL 3.5+. X25519MLKEM768 requires a compatible SMTP TLS 1.3 peer.
  sources:
    - id: search-20261210-key-exchange-1
      url: https://raw.githubusercontent.com/mikel/mail/2.9.1/lib/mail/network/delivery_methods/smtp.rb
      title: raw.githubusercontent.com · delivery_methods/smtp.rb
      published: null
      accessed: 2026-12-11
      quote: to configure STARTTLS, use the `enable_starttls`-flag
    - id: search-20261210-key-exchange-2
      url: https://raw.githubusercontent.com/mikel/mail/2.9.1/lib/mail/network/delivery_methods/smtp.rb
      title: raw.githubusercontent.com · delivery_methods/smtp.rb
      published: null
      accessed: 2026-12-11
      quote: context = Net::SMTP.default_ssl_context
    - id: search-20261210-key-exchange-3
      url: https://raw.githubusercontent.com/ruby/net-smtp/v0.5.1/lib/net/smtp.rb
      title: raw.githubusercontent.com · net/smtp.rb
      published: null
      accessed: 2026-12-11
      quote: context = OpenSSL::SSL::SSLContext.new
    - id: search-20261210-key-exchange-4
      url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/NEWS.md
      title: raw.githubusercontent.com · openssl-3.5.0/NEWS.md
      published: null
      accessed: 2026-12-11
      quote: The default TLS keyshares have been changed to offer X25519MLKEM768
  requires:
    - setting
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Mail's SMTP path creates a Net::SMTP TLS context. The Ruby OpenSSL build, mail server certificate and policy are needed to identify the effective TLS signature. The evidence here covers SMTP delivery.
  sources:
    - id: search-20261210-signatures-1
      url: https://raw.githubusercontent.com/mikel/mail/2.9.1/lib/mail/network/delivery_methods/smtp.rb
      title: raw.githubusercontent.com · delivery_methods/smtp.rb
      published: null
      accessed: 2026-12-11
      quote: context = Net::SMTP.default_ssl_context
    - id: search-20261210-signatures-2
      url: https://raw.githubusercontent.com/ruby/net-smtp/v0.5.1/lib/net/smtp.rb
      title: raw.githubusercontent.com · net/smtp.rb
      published: null
      accessed: 2026-12-11
      quote: context = OpenSSL::SSL::SSLContext.new
summary: Ruby Mail can negotiate hybrid SMTP TLS with a compatible server and Ruby linked to OpenSSL 3.5+. Enable TLS or require STARTTLS.
last_verified: "2026-12-08"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/mail.json
    title: RubyGems publisher metadata for mail
    published: null
    accessed: '2026-12-03'
    quote: A really Ruby Mail handler.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/mail.json
    title: RubyGems publisher metadata for mail
    published: null
    accessed: '2026-12-03'
    quote: A really Ruby Mail handler.
    id: signatures-1
scopes:
  - id: tls
    label: Mail client TLS
    operation: tls
    plane: data
    applies_when: Ruby Mail can negotiate hybrid SMTP TLS with a compatible server and Ruby linked to OpenSSL 3.5+. Enable TLS or require STARTTLS.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: For SMTP, enable TLS or require STARTTLS and use a Ruby OpenSSL build linked against OpenSSL 3.5+. X25519MLKEM768 requires a compatible SMTP TLS 1.3 peer.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - search-20261210-key-exchange-1
          - search-20261210-key-exchange-2
          - search-20261210-key-exchange-3
          - search-20261210-key-exchange-4
      - role: client
        capability: signatures
        status: unknown
        note: Mail's SMTP path creates a Net::SMTP TLS context. The Ruby OpenSSL build, mail server certificate and policy are needed to identify the effective TLS signature. The evidence here covers SMTP delivery.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-20261210-signatures-1
          - search-20261210-signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: rubygems/logger
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/mail/versions/2.9.1.json
    basis: declared
  - target: rubygems/mini_mime
    constraint: ">= 0.1.1"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/mail/versions/2.9.1.json
    basis: declared
  - target: rubygems/net-imap
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/mail/versions/2.9.1.json
    basis: declared
  - target: rubygems/net-pop
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/mail/versions/2.9.1.json
    basis: declared
  - target: rubygems/net-smtp
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/mail/versions/2.9.1.json
    basis: declared
---

Ruby Mail can negotiate hybrid SMTP TLS with a compatible server and Ruby linked to OpenSSL 3.5+. Enable TLS or require STARTTLS.
