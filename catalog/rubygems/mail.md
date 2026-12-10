---
schema_version: 3
description: A really Ruby Mail handler.
description_source: https://rubygems.org/api/v1/gems/mail.json
latest_known_version: 2.9.1
latest_known_version_source: https://rubygems.org/api/v1/gems/mail.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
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
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Net::SMTP, Net::IMAP or Net::POP using Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/mail.json"
      title: "RubyGems publisher metadata for mail"
      published: null
      accessed: "2026-12-03"
      quote: "A really Ruby Mail handler."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Net::SMTP, Net::IMAP or Net::POP using Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/mail.json"
      title: "RubyGems publisher metadata for mail"
      published: null
      accessed: "2026-12-03"
      quote: "A really Ruby Mail handler."
summary: "Check Net::SMTP, Net::IMAP or Net::POP using Ruby OpenSSL for the effective algorithms."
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
    applies_when: Check Net::SMTP, Net::IMAP or Net::POP using Ruby OpenSSL for the effective algorithms.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from Net::SMTP, Net::IMAP or Net::POP using Ruby OpenSSL.
        source_refs:
          - key-exchange-1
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

Check Net::SMTP, Net::IMAP or Net::POP using Ruby OpenSSL for the effective algorithms.
