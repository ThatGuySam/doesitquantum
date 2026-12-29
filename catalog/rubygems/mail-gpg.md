---
schema_version: 3
description: Mail GPG adds GPG encryption and signing to the Ruby Mail library.
description_source: https://rubygems.org/api/v1/gems/mail-gpg.json
latest_known_version: 0.4.6
latest_known_version_source: https://rubygems.org/api/v1/gems/mail-gpg.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/mail-gpg
id: "mail-gpg"
name: "mail-gpg"
kind: "package"
ecosystem: "rubygems"
vendor: "jkraemer"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from GPGME and installed GnuPG."
  sources:
    - url: "https://rubygems.org/api/v1/gems/mail-gpg.json"
      title: "RubyGems publisher metadata for mail-gpg"
      published: null
      accessed: "2026-12-03"
      quote: "GPG/MIME encryption plugin for the Ruby Mail Library This tiny gem adds GPG capabilities to Mail::Message and ActionMailer::Base. Because privacy matters."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from GPGME and installed GnuPG."
  sources:
    - url: "https://rubygems.org/api/v1/gems/mail-gpg.json"
      title: "RubyGems publisher metadata for mail-gpg"
      published: null
      accessed: "2026-12-03"
      quote: "GPG/MIME encryption plugin for the Ruby Mail Library This tiny gem adds GPG capabilities to Mail::Message and ActionMailer::Base. Because privacy matters."
summary: "The mail-gpg plugin uses GPGME for OpenPGP mail encryption and signing. The installed GnuPG implementation and selected keys determine the algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: file-encryption
scope_sources:
  - url: https://rubygems.org/api/v1/gems/mail-gpg.json
    title: RubyGems publisher metadata for mail-gpg
    published: null
    accessed: '2026-12-03'
    quote: GPG/MIME encryption plugin for the Ruby Mail Library This tiny gem adds GPG capabilities to Mail::Message and ActionMailer::Base. Because privacy matters.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/mail-gpg.json
    title: RubyGems publisher metadata for mail-gpg
    published: null
    accessed: '2026-12-03'
    quote: GPG/MIME encryption plugin for the Ruby Mail Library This tiny gem adds GPG capabilities to Mail::Message and ActionMailer::Base. Because privacy matters.
    id: signatures-1
  - id: registry-1
    url: https://rubygems.org/api/v2/rubygems/mail-gpg/versions/0.4.6.json
    title: mail-gpg 0.4.6 registry dependency declaration
    quote: '{"name":"gpgme","requirements":"~> 2.0, >= 2.0.2"}'
    published: null
    accessed: '2026-12-03'
  - id: registry-2
    url: https://rubygems.org/api/v2/rubygems/mail-gpg/versions/0.4.6.json
    title: mail-gpg 0.4.6 registry dependency declaration
    quote: '{"name":"gpgme","requirements":"~> 2.0, >= 2.0.2"}'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: file-encryption
    label: GPG/MIME message encryption and signing
    operation: file-encryption
    plane: at-rest
    applies_when: The Ruby Mail application uses mail-gpg to encrypt or sign a GPG/MIME message.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
      - registry-2
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: requirement-1
        role: local
        capability: key_exchange
        group: gpgme
        target: rubygems/gpgme
        version_constraint: ~> 2.0, >= 2.0.2
        applies_when: The plugin calls GPGME to encrypt the message for its recipients.
        feature: OpenPGP encryption binding
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.4.6 registry record declares this package. Check the installed version and selected configuration for the named operation.
      - id: requirement-2
        role: local
        capability: signatures
        group: gpgme
        target: rubygems/gpgme
        version_constraint: ~> 2.0, >= 2.0.2
        applies_when: The plugin calls GPGME to sign the message with the selected key.
        feature: OpenPGP signing binding
        source_refs:
          - registry-2
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.4.6 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: rubygems/gpgme
    constraint: ~> 2.0, >= 2.0.2
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/mail-gpg/versions/0.4.6.json
    basis: declared
  - target: rubygems/mail
    constraint: ~> 2.5, >= 2.5.3
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/mail-gpg/versions/0.4.6.json
    basis: declared
---

The mail-gpg plugin uses GPGME for OpenPGP mail encryption and signing. The installed GnuPG implementation and selected keys determine the algorithms.
