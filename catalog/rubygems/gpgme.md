---
schema_version: 3
description: Ruby-GPGME is a Ruby language binding of GPGME (GnuPG Made Easy).
description_source: https://rubygems.org/api/v1/gems/gpgme.json
latest_known_version: 2.1.2
latest_known_version_source: https://rubygems.org/api/v1/gems/gpgme.json
latest_known_version_checked: 2026-12-20
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: rubygems/gpgme
id: "gpgme"
name: "gpgme"
kind: "package"
ecosystem: "rubygems"
vendor: "ueno"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: pq-opt-in
  since_version: null
  algorithm: Hybrid ML-KEM
  note: For OpenPGP file encryption, use the GnuPG 2.5.24 engine in RFC 9980 mode with a compatible ML-KEM recipient key. The Ruby gem delegates to its installed GPGME engine. GnuPG advises against production use of gpgsm 2.5.25’s ML-KEM+ECC encryption and decryption for CMS.
  sources:
    - id: search-20261210-key-exchange-1
      url: https://raw.githubusercontent.com/ueno/ruby-gpgme/v2.1.2/lib/gpgme/ctx.rb
      title: raw.githubusercontent.com · gpgme/ctx.rb
      published: null
      accessed: 2026-12-11
      quote: Either +PROTOCOL_OpenPGP+ or +PROTOCOL_CMS+.
    - id: search-20261210-key-exchange-2
      url: https://raw.githubusercontent.com/ueno/ruby-gpgme/v2.1.2/README.md
      title: raw.githubusercontent.com · v2.1.2/README.md
      published: null
      accessed: 2026-12-11
      quote: methods to obtain information about the GPG engine in use
    - id: search-20261210-key-exchange-3
      url: https://lists.gnupg.org/pipermail/gnupg-announce/2026q3/000516.html
      title: lists.gnupg.org · 2026q3/000516.html
      published: null
      accessed: 2026-12-11
      quote: In 9980 mode support PQC encryption using ML-KEM
    - id: cms-encryption-warning
      url: https://lists.gnupg.org/pipermail/gnupg-announce/2026q4/000518.html
      title: GnuPG 2.5.25 release announcement
      published: null
      accessed: 2026-12-20
      quote: "gpgsm: Support for ML-KEM+ECC en- and decryption. Obviously this is not well tested and should not yet be used for production."
  requires:
    - setting
signatures:
  status: pq-opt-in
  since_version: null
  algorithm: ML-DSA
  note: Select the CMS protocol and GnuPG 2.5.25's gpgsm engine, with an ML-DSA key and certificate. The upstream announcement covers CMS signing and verification. OpenPGP signing support remains unverified.
  sources:
    - id: search-20261210-signatures-1
      url: https://raw.githubusercontent.com/ueno/ruby-gpgme/v2.1.2/lib/gpgme/ctx.rb
      title: raw.githubusercontent.com · gpgme/ctx.rb
      published: null
      accessed: 2026-12-11
      quote: Either +PROTOCOL_OpenPGP+ or +PROTOCOL_CMS+.
    - id: search-20261210-signatures-2
      url: https://raw.githubusercontent.com/ueno/ruby-gpgme/v2.1.2/README.md
      title: raw.githubusercontent.com · v2.1.2/README.md
      published: null
      accessed: 2026-12-11
      quote: methods to obtain information about the GPG engine in use
    - id: search-20261210-signatures-3
      url: https://raw.githubusercontent.com/ueno/ruby-gpgme/v2.1.2/lib/gpgme/ctx.rb
      title: raw.githubusercontent.com · gpgme/ctx.rb
      published: null
      accessed: 2026-12-11
      quote: GPGME::gpgme_op_sign(self, plain, sig, mode)
    - id: search-20261210-signatures-4
      url: https://lists.gnupg.org/pipermail/gnupg-announce/2026q4/000518.html
      title: lists.gnupg.org · 2026q4/000518.html
      published: null
      accessed: 2026-12-11
      quote: "gpgsm: Support for ML-DSA signing and verification."
  requires:
    - setting
    - private-pki
summary: GPGME can use ML-KEM for OpenPGP encryption with GnuPG 2.5.24 in RFC 9980 mode. ML-DSA signing requires CMS, gpgsm 2.5.25 and matching credentials.
last_verified: "2026-12-20"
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
    applies_when: GPGME can use ML-KEM for OpenPGP encryption with GnuPG 2.5.24 in RFC 9980 mode. ML-DSA signing requires CMS, gpgsm 2.5.25 and matching credentials.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: For OpenPGP file encryption, use the GnuPG 2.5.24 engine in RFC 9980 mode with a compatible ML-KEM recipient key. The Ruby gem delegates to its installed GPGME engine. GnuPG advises against production use of gpgsm 2.5.25’s ML-KEM+ECC encryption and decryption for CMS.
        basis: primary
        since_version: null
        algorithm: Hybrid ML-KEM
        source_refs:
          - search-20261210-key-exchange-1
          - search-20261210-key-exchange-2
          - search-20261210-key-exchange-3
          - cms-encryption-warning
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Select the CMS protocol and GnuPG 2.5.25's gpgsm engine, with an ML-DSA key and certificate. The upstream announcement covers CMS signing and verification. OpenPGP signing support remains unverified.
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - search-20261210-signatures-1
          - search-20261210-signatures-2
          - search-20261210-signatures-3
          - search-20261210-signatures-4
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
dependencies:
  - target: rubygems/mini_portile2
    constraint: ~> 2.7
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/gpgme/versions/2.1.2.json
    basis: declared
---

GPGME can use ML-KEM for OpenPGP encryption with GnuPG 2.5.24 in RFC 9980 mode. ML-DSA signing requires CMS, gpgsm 2.5.25 and matching credentials.
