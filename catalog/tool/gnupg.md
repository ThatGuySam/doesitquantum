---
schema_version: 3
description: GnuPG encrypts and signs files and messages using OpenPGP.
description_source: https://lists.gnupg.org/pipermail/gnupg-announce/2026q3/000516.html
latest_known_version: 2.5.25
latest_known_version_source: https://lists.gnupg.org/pipermail/gnupg-announce/2026q4/000518.html
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "gnupg"
name: "GnuPG"
kind: "app"
ecosystem: "tool"
vendor: "GnuPG Project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  requires:
    - flag
  status: "pq-opt-in"
  since_version: "2.5.0"
  algorithm: "hybrid Kyber / ML-KEM + ECC"
  note: "GnuPG 2.5.0 introduced the pqc key-generation option. Version 2.5.24 supports RFC 9980 encryption in 9980 mode. Separately, gpgsm 2.5.25 supports ML-KEM+ECC encryption and decryption. GnuPG advises against production use of that gpgsm feature."
  sources:
    - url: "https://raw.githubusercontent.com/gpg/gnupg/master/NEWS"
      title: "raw.githubusercontent.com/gpg/gnupg/master/NEWS"
      published: null
      accessed: "2026-12-03"
      quote: "Allow algo string \"pqc\" for --quick-gen-key."
    - url: "https://lists.gnupg.org/pipermail/gnupg-announce/2026q3/000516.html"
      title: "[Announce] GnuPG 2.5.24 and Gpg4win 5.1.1 released"
      published: null
      accessed: "2026-12-03"
      quote: "In 9980 mode support PQC encryption using ML-KEM"
    - url: https://lists.gnupg.org/pipermail/gnupg-announce/2026q4/000518.html
      title: GnuPG 2.5.25 release announcement for gpgsm
      published: null
      accessed: 2026-12-14
      quote: "gpgsm: Support for ML-KEM+ECC en- and decryption. Obviously this\nis not well tested and should not yet be used for production."
signatures:
  status: pq-opt-in
  requires: [flag]
  since_version: "2.5.25"
  algorithm: ML-DSA (gpgsm S/MIME/CMS)
  note: "GnuPG 2.5.25 adds ML-DSA signing and verification to gpgsm for S/MIME and CMS. Select the ML-DSA signer with --local-user if it is not the default signing key. This requires a matching key and certificate. A working stable OpenPGP composite ML-DSA signing path in gpg remains unverified."
  sources:
    - url: https://lists.gnupg.org/pipermail/gnupg-announce/2026q4/000518.html
      title: "[Announce] GnuPG 2.5.25 released"
      published: 2026-12-09
      accessed: 2026-12-09
      quote: "gpgsm: Support for ML-DSA signing and verification."
    - url: https://raw.githubusercontent.com/gpg/gnupg/gnupg-2.5.25/g10/misc.c
      title: raw.githubusercontent.com/gpg/gnupg/gnupg-2.5.25/g10/misc.c
      published: null
      accessed: 2026-12-09
      quote: "case PUBKEY_ALGO_MLD87_448:"
    - url: "https://raw.githubusercontent.com/gpg/gnupg/gnupg-2.5.25/doc/gpgsm.texi"
      title: "GnuPG 2.5.25 gpgsm signing key selection"
      published: null
      accessed: "2026-12-28"
      quote: "@item --local-user @var{user_id}\n@item -u @var{user_id}\n@opindex local-user\nSet the user(s) to be used for signing."
summary: GnuPG 2.5.24 supports opt-in ML-KEM OpenPGP encryption in RFC 9980 mode. Version 2.5.25 adds ML-DSA to gpgsm for S/MIME/CMS with matching keys and certificates. OpenPGP post-quantum signing remains unverified.
last_verified: "2026-12-14"
confidence: "primary"
statement_hosts:
  - "raw.githubusercontent.com/gpg"
  - "lists.gnupg.org"
statements:
  - url: "https://lists.gnupg.org/pipermail/gnupg-announce/2026q3/000516.html"
    title: "GnuPG 2.5.24 release announcement"
    published: "2026-09-23"
    accessed: "2026-12-03"
    quote: "In 9980 mode support PQC encryption using ML-KEM (aka Kyber)"
    publisher: "GnuPG"
    kind: "release-notes"
  - url: "https://raw.githubusercontent.com/gpg/gnupg/master/NEWS"
    title: "GnuPG 2.5.25 development notes for CMS signatures"
    published: null
    accessed: "2026-12-06"
    quote: "gpgsm: Support for ML-DSA signing and verification."
    publisher: "GnuPG"
    kind: "release-notes"
headline_scope: file-encryption
scope_sources:
  - url: https://raw.githubusercontent.com/gpg/gnupg/master/NEWS
    title: raw.githubusercontent.com/gpg/gnupg/master/NEWS
    published: null
    accessed: '2026-12-03'
    quote: Allow algo string "pqc" for --quick-gen-key.
    id: key-exchange-1
  - url: https://lists.gnupg.org/pipermail/gnupg-announce/2026q3/000516.html
    title: '[Announce] GnuPG 2.5.24 and Gpg4win 5.1.1 released'
    published: null
    accessed: '2026-12-03'
    quote: In 9980 mode support PQC encryption using ML-KEM
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/gpg/gnupg/gnupg-2.5.24/g10/misc.c
    title: raw.githubusercontent.com/gpg/gnupg/gnupg-2.5.24/g10/misc.c
    published: null
    accessed: '2026-12-03'
    quote: if (!ga) return gpg_error (GPG_ERR_PUBKEY_ALGO);
    id: signatures-1
  - url: https://raw.githubusercontent.com/gpg/gnupg/gnupg-2.5.24/g10/misc.c
    title: raw.githubusercontent.com/gpg/gnupg/gnupg-2.5.24/g10/misc.c
    published: null
    accessed: '2026-12-03'
    quote: 'case PUBKEY_ALGO_MLD87_448: use = PUBKEY_USAGE_CERT | PUBKEY_USAGE_SIG;'
    id: signatures-2
  - id: gpgsm-release
    url: https://lists.gnupg.org/pipermail/gnupg-announce/2026q4/000518.html
    title: '[Announce] GnuPG 2.5.25 released'
    published: '2026-12-09'
    accessed: '2026-12-09'
    quote: 'gpgsm: Support for ML-DSA signing and verification.'
  - id: gpgsm-signer
    url: https://raw.githubusercontent.com/gpg/gnupg/gnupg-2.5.25/doc/gpgsm.texi
    title: GnuPG 2.5.25 gpgsm signing key selection
    published: null
    accessed: '2026-12-28'
    quote: "@item --local-user @var{user_id}\n@item -u @var{user_id}\n@opindex local-user\nSet the user(s) to be used for signing."
scopes:
  - id: file-encryption
    label: GnuPG OpenPGP file encryption
    operation: file-encryption
    plane: at-rest
    applies_when: GnuPG in the documented OpenPGP profile using an explicitly selected PQ recipient key.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - signatures-2
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: GnuPG 2.5.0 introduced the pqc key-generation option. Version 2.5.24 supports RFC 9980 encryption in 9980 mode. Separately, gpgsm 2.5.25 supports ML-KEM+ECC encryption and decryption. GnuPG advises against production use of that gpgsm feature.
        basis: primary
        since_version: 2.5.0
        algorithm: hybrid Kyber / ML-KEM + ECC
        source_refs:
          - key-exchange-1
          - key-exchange-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: gpgsm-signing
    label: GnuPG S/MIME and CMS signatures with gpgsm
    operation: file-signing
    plane: at-rest
    applies_when: Signing or verifying an S/MIME or CMS message with a matching ML-DSA certificate in gpgsm 2.5.25 or later.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - gpgsm-release
      - gpgsm-signer
    claims:
      - role: local
        capability: signatures
        status: pq-opt-in
        note: GnuPG 2.5.25 adds ML-DSA signing and verification to gpgsm for S/MIME and CMS. Select the ML-DSA signer with --local-user if it is not the default signing key. This requires a matching key and certificate. A working stable OpenPGP composite ML-DSA signing path in gpg remains unverified.
        basis: primary
        since_version: 2.5.25
        algorithm: ML-DSA
        source_refs:
          - gpgsm-release
          - gpgsm-signer
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: homebrew/gettext
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/gnupg.json
    basis: declared
  - target: homebrew/libassuan
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/gnupg.json
    basis: declared
  - target: homebrew/libgcrypt
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/gnupg.json
    basis: declared
  - target: homebrew/libgpg-error
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/gnupg.json
    basis: declared
  - target: homebrew/libksba
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/gnupg.json
    basis: declared
  - target: homebrew/libusb
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/gnupg.json
    basis: declared
  - target: homebrew/npth
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/gnupg.json
    basis: declared
  - target: homebrew/pinentry
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/gnupg.json
    basis: declared
  - target: homebrew/readline
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/gnupg.json
    basis: declared
  - target: tool/gnutls
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/gnupg.json
    basis: declared
---

GnuPG 2.5.24 supports opt-in ML-KEM OpenPGP encryption in RFC 9980 mode. Version 2.5.25 adds ML-DSA to gpgsm for S/MIME/CMS with matching keys and certificates. OpenPGP post-quantum signing remains unverified.

## Official statements

- [GnuPG 2.5.24 release announcement](<https://lists.gnupg.org/pipermail/gnupg-announce/2026q3/000516.html>) · 2026-09-23
- [GnuPG 2.5.25 development notes for CMS signatures](<https://raw.githubusercontent.com/gpg/gnupg/master/NEWS>) · read 2026-12-06
