---
schema_version: 2
id: "gpgme"
name: "gpgme"
kind: "package"
ecosystem: "rubygems"
vendor: "ueno"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from the installed GnuPG engine via GPGME."
  sources:
    - url: "https://rubygems.org/api/v1/gems/gpgme.json"
      title: "RubyGems publisher metadata for gpgme"
      published: null
      accessed: "2026-12-03"
      quote: "Ruby-GPGME is a Ruby language binding of GPGME (GnuPG Made Easy). GnuPG Made Easy (GPGME) is a library designed to make access"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from the installed GnuPG engine via GPGME."
  sources:
    - url: "https://rubygems.org/api/v1/gems/gpgme.json"
      title: "RubyGems publisher metadata for gpgme"
      published: null
      accessed: "2026-12-03"
      quote: "Ruby-GPGME is a Ruby language binding of GPGME (GnuPG Made Easy). GnuPG Made Easy (GPGME) is a library designed to make access"
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: file-encryption
scope_sources:
  - url: https://rubygems.org/api/v1/gems/gpgme.json
    title: RubyGems publisher metadata for gpgme
    published: null
    accessed: '2026-12-03'
    quote: Ruby-GPGME is a Ruby language binding of GPGME (GnuPG Made Easy). GnuPG Made Easy (GPGME) is a library designed to make access
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/gpgme.json
    title: RubyGems publisher metadata for gpgme
    published: null
    accessed: '2026-12-03'
    quote: Ruby-GPGME is a Ruby language binding of GPGME (GnuPG Made Easy). GnuPG Made Easy (GPGME) is a library designed to make access
    id: signatures-1
scopes:
  - id: file-encryption
    label: GPGME local signing and file encryption
    operation: file-encryption
    plane: at-rest
    applies_when: Review the package’s key exchange and signature paths where it is used.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: local
        capability: key_exchange
        group: gnupg
        target: tool/gnupg
        version_constraint: Installed GnuPG build selected by GPGME
        applies_when: Review the package’s key exchange and signature paths where it is used.
        feature: GnuPG operation invoked through GPGME
        source_refs:
          - key-exchange-1
        selection: selected
        evaluation:
          status: unresolved
          note: Verify the installed provider and OpenPGP key types.
---

Review the package’s key exchange and signature paths where it is used.
