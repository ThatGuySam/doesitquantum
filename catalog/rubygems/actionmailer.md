---
schema_version: 3
description: Email on Rails.
description_source: https://rubygems.org/api/v1/gems/actionmailer.json
latest_known_version: 8.1.4.1
latest_known_version_source: https://rubygems.org/api/v1/gems/actionmailer.json
latest_known_version_checked: 2026-12-25
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/actionmailer
id: "actionmailer"
name: "actionmailer"
kind: "package"
ecosystem: "rubygems"
vendor: "rails"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Rails registers Mail::SMTP for SMTP delivery. Check the configured mail transport and its TLS settings."
  sources:
    - url: "https://rubygems.org/api/v1/gems/actionmailer.json"
      title: "RubyGems publisher metadata for actionmailer"
      published: null
      accessed: "2026-12-03"
      quote: "Email on Rails. Compose, deliver, and test emails using the familiar controller/view pattern. First-class support for multipart email and attachments."
    - url: "https://raw.githubusercontent.com/rails/rails/v8.1.4.1/actionmailer/lib/action_mailer/delivery_methods.rb"
      title: "Rails 8.1.4.1 SMTP delivery method"
      published: null
      accessed: "2026-12-25"
      quote: "add_delivery_method :smtp, Mail::SMTP,"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Mail and Net::SMTP using Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/actionmailer.json"
      title: "RubyGems publisher metadata for actionmailer"
      published: null
      accessed: "2026-12-03"
      quote: "Email on Rails. Compose, deliver, and test emails using the familiar controller/view pattern. First-class support for multipart email and attachments."
summary: "Action Mailer registers Mail::SMTP for SMTP delivery. TLS depends on the configured mail transport and receiving SMTP server."
last_verified: "2026-12-25"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/actionmailer.json
    title: RubyGems publisher metadata for actionmailer
    published: null
    accessed: '2026-12-03'
    quote: Email on Rails. Compose, deliver, and test emails using the familiar controller/view pattern. First-class support for multipart email and attachments.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/actionmailer.json
    title: RubyGems publisher metadata for actionmailer
    published: null
    accessed: '2026-12-03'
    quote: Email on Rails. Compose, deliver, and test emails using the familiar controller/view pattern. First-class support for multipart email and attachments.
    id: signatures-1
  - id: registry-1
    url: https://rubygems.org/api/v2/rubygems/actionmailer/versions/8.1.4.1.json
    title: actionmailer 8.1.4.1 registry dependency declaration
    quote: '{"name":"mail","requirements":">= 2.8.0"}'
    published: null
    accessed: '2026-12-03'
  - id: implementation
    url: https://raw.githubusercontent.com/rails/rails/v8.1.4.1/actionmailer/lib/action_mailer/delivery_methods.rb
    title: Rails 8.1.4.1 SMTP delivery method
    published: null
    accessed: '2026-12-25'
    quote: "add_delivery_method :smtp, Mail::SMTP,"
scopes:
  - id: tls
    label: Action Mailer SMTP delivery
    operation: tls
    plane: data
    applies_when: The Rails application sends mail through an SMTP server using TLS.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - implementation
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Rails registers Mail::SMTP for SMTP delivery. Check the configured mail transport and its TLS settings.
        source_refs:
          - implementation
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: mail
        target: rubygems/mail
        version_constraint: '>= 2.8.0'
        applies_when: Action Mailer selects the Mail gem’s SMTP delivery method.
        feature: SMTP delivery through Mail
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 8.1.4.1 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: rubygems/actionpack
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actionmailer/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/actionview
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actionmailer/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/activejob
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actionmailer/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/activesupport
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actionmailer/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/mail
    constraint: ">= 2.8.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actionmailer/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/rails-dom-testing
    constraint: ~> 2.2
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actionmailer/versions/8.1.4.1.json
    basis: declared
---

Action Mailer registers Mail::SMTP for SMTP delivery. TLS depends on the configured mail transport and receiving SMTP server.
