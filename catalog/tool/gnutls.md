---
schema_version: 3
description: GnuTLS is a library that implements TLS and related protocols.
description_source: https://www.gnutls.org/
latest_known_version: 3.8.14
latest_known_version_source: https://www.gnupg.org/ftp/gcrypt/gnutls/v3.8/
latest_known_version_checked: 2026-12-30
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "gnutls"
name: "GnuTLS"
kind: "software"
ecosystem: "tool"
vendor: "GnuTLS Project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  requires: [flag]
  since_version: "3.8.7"
  algorithm: "X25519MLKEM768"
  note: "Version 3.8.7 offered draft Kyber via liboqs. Version 3.8.8 added final ML-KEM and 3.8.9 added ML-KEM-1024 and leancrypto. Version 3.8.10 retained leancrypto only."
  sources:
    - url: "https://raw.githubusercontent.com/gnutls/gnutls/master/NEWS"
      title: "raw.githubusercontent.com/gnutls/gnutls/master/NEWS"
      published: null
      accessed: "2026-12-03"
      quote: "Experimental support for X25519MLKEM768 and SecP256r1MLKEM768 key exchange in TLS 1.3"
    - url: "https://raw.githubusercontent.com/gnutls/gnutls/master/NEWS"
      title: "raw.githubusercontent.com/gnutls/gnutls/master/NEWS"
      published: null
      accessed: "2026-12-03"
      quote: "support for post-quantum cryptography (PQC) is now only provided through leancrypto"
    - url: "https://raw.githubusercontent.com/gnutls/gnutls/master/NEWS"
      title: "raw.githubusercontent.com/gnutls/gnutls/master/NEWS"
      published: null
      accessed: "2026-12-03"
      quote: "this key exchange is disabled by default and can be enabled with the --with-liboqs configure option"
    - url: "https://raw.githubusercontent.com/gnutls/gnutls/3.8.14/configure.ac"
      title: "GnuTLS 3.8.14 leancrypto configure option"
      published: null
      accessed: "2026-12-28"
      quote: "[--with-leancrypto], [enable leancrypto support]"
    - url: https://raw.githubusercontent.com/gnutls/gnutls/3.8.14/NEWS
      title: "GnuTLS 3.8.9 changes in the 3.8.14 release history"
      published: null
      accessed: 2026-12-30
      quote: "Support for ML-KEM-1024 key encapsulation mechanism"
signatures:
  status: "pq-opt-in"
  requires: [flag]
  since_version: "3.8.9"
  algorithm: "ML-DSA"
  note: "Version 3.8.9 introduced experimental signing and 3.8.10 added TLS handshake signatures. Version 3.8.14 adds raw ML-DSA public key import and export."
  sources:
    - url: "https://raw.githubusercontent.com/gnutls/gnutls/master/NEWS"
      title: "raw.githubusercontent.com/gnutls/gnutls/master/NEWS"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA signatures can now be used in TLS"
    - url: "https://raw.githubusercontent.com/gnutls/gnutls/3.8.14/NEWS"
      title: "GnuTLS 3.8.14 release notes"
      published: null
      accessed: "2026-12-13"
      quote: "Add gnutls_pubkey_{import,export}_mldsa_raw()"
    - url: "https://raw.githubusercontent.com/gnutls/gnutls/3.8.14/configure.ac"
      title: "GnuTLS 3.8.14 leancrypto configure option"
      published: null
      accessed: "2026-12-28"
      quote: "[--with-leancrypto], [enable leancrypto support]"
summary: "Check the distribution build and effective priority string."
last_verified: "2026-12-30"
confidence: "primary"
statement_hosts:
  - "raw.githubusercontent.com/gnutls"
statements:
  - url: "https://raw.githubusercontent.com/gnutls/gnutls/master/NEWS"
    title: "GnuTLS NEWS -- History of user-visible changes. -*- outline -*-"
    publisher: "GnuTLS Project"
    published: null
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "Experimental support for X25519MLKEM768 and SecP256r1MLKEM768 key exchange in TLS 1.3"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/gnutls/gnutls/master/NEWS
    title: raw.githubusercontent.com/gnutls/gnutls/master/NEWS
    published: null
    accessed: '2026-12-03'
    quote: Experimental support for X25519MLKEM768 and SecP256r1MLKEM768 key exchange in TLS 1.3
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/gnutls/gnutls/master/NEWS
    title: raw.githubusercontent.com/gnutls/gnutls/master/NEWS
    published: null
    accessed: '2026-12-03'
    quote: support for post-quantum cryptography (PQC) is now only provided through leancrypto
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/gnutls/gnutls/master/NEWS
    title: raw.githubusercontent.com/gnutls/gnutls/master/NEWS
    published: null
    accessed: '2026-12-03'
    quote: this key exchange is disabled by default and can be enabled with the --with-liboqs configure option
    id: key-exchange-3
  - url: https://raw.githubusercontent.com/gnutls/gnutls/master/NEWS
    title: raw.githubusercontent.com/gnutls/gnutls/master/NEWS
    published: null
    accessed: '2026-12-03'
    quote: ML-DSA signatures can now be used in TLS
    id: signatures-1
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/gnutls/gnutls/3.8.14/configure.ac"
    title: "GnuTLS 3.8.14 leancrypto configure option"
    published: null
    accessed: "2026-12-28"
    quote: "[--with-leancrypto], [enable leancrypto support]"
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/gnutls/gnutls/3.8.14/configure.ac"
    title: "GnuTLS 3.8.14 leancrypto configure option"
    published: null
    accessed: "2026-12-28"
    quote: "[--with-leancrypto], [enable leancrypto support]"
scopes:
  - id: tls
    label: GnuTLS 3.8.10 TLS with leancrypto
    operation: tls
    plane: data
    applies_when: GnuTLS 3.8.10 built with leancrypto and configured for the hybrid TLS groups and a compatible peer.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: Version 3.8.7 offered draft Kyber via liboqs. Version 3.8.8 added final ML-KEM and 3.8.9 added ML-KEM-1024 and leancrypto. Version 3.8.10 retained leancrypto only.
        basis: primary
        since_version: 3.8.7
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - key-exchange-setup
      - role: client
        capability: signatures
        status: pq-opt-in
        note: Version 3.8.9 introduced experimental signing and 3.8.10 added TLS handshake signatures. Version 3.8.14 adds raw ML-DSA public key import and export.
        basis: primary
        since_version: 3.8.9
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-setup
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: Version 3.8.7 offered draft Kyber via liboqs. Version 3.8.8 added final ML-KEM and 3.8.9 added ML-KEM-1024 and leancrypto. Version 3.8.10 retained leancrypto only.
        basis: primary
        since_version: 3.8.7
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - key-exchange-setup
      - role: server
        capability: signatures
        status: pq-opt-in
        note: Version 3.8.9 introduced experimental signing and 3.8.10 added TLS handshake signatures. Version 3.8.14 adds raw ML-DSA public key import and export.
        basis: primary
        since_version: 3.8.9
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-setup
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: leancrypto
        version_constraint: The supported leancrypto build for GnuTLS 3.8.10
        applies_when: GnuTLS 3.8.10 built with leancrypto and configured for the hybrid TLS groups and a compatible peer.
        feature: leancrypto
        source_refs:
          - key-exchange-2
        selection: selected
        evaluation:
          status: unresolved
          note: The release names leancrypto as its required PQ provider.
        external:
          url: https://github.com/smuellerDD/leancrypto
          name: leancrypto
  - id: liboqs-tls
    label: GnuTLS 3.8.8 TLS with liboqs
    operation: tls
    plane: data
    applies_when: GnuTLS 3.8.8 with its optional liboqs PQ integration enabled.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: Version 3.8.7 offered draft Kyber via liboqs. Version 3.8.8 added final ML-KEM and 3.8.9 added ML-KEM-1024 and leancrypto. Version 3.8.10 retained leancrypto only.
        basis: primary
        since_version: 3.8.7
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: Version 3.8.7 offered draft Kyber via liboqs. Version 3.8.8 added final ML-KEM and 3.8.9 added ML-KEM-1024 and leancrypto. Version 3.8.10 retained leancrypto only.
        basis: primary
        since_version: 3.8.7
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: liboqs
        target: tool/liboqs
        version_constraint: Compatible liboqs built into GnuTLS 3.8.8
        applies_when: GnuTLS 3.8.8 with its optional liboqs PQ integration enabled.
        feature: GnuTLS 3.8.8 optional KEM provider
        source_refs:
          - key-exchange-1
          - key-exchange-3
        selection: selected
        evaluation:
          status: unresolved
          note: Check that the earlier release was compiled with liboqs.
dependencies:
  - target: homebrew/ca-certificates
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/gnutls.json
    basis: declared
  - target: homebrew/gettext
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/gnutls.json
    basis: declared
  - target: homebrew/gmp
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/gnutls.json
    basis: declared
  - target: homebrew/libidn2
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/gnutls.json
    basis: declared
  - target: homebrew/libtasn1
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/gnutls.json
    basis: declared
  - target: homebrew/libunistring
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/gnutls.json
    basis: declared
  - target: homebrew/nettle
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/gnutls.json
    basis: declared
  - target: homebrew/p11-kit
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/gnutls.json
    basis: declared
---

Check the distribution build and effective priority string.

## Official statements

- [GnuTLS NEWS -- History of user-visible changes. -&#42;- outline -&#42;-](<https://raw.githubusercontent.com/gnutls/gnutls/master/NEWS>) · read 2026-12-03
