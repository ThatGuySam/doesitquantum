---
schema_version: 3
description: LibreSSL is a library and toolkit for cryptography and TLS.
description_source: https://github.com/libressl/portable
latest_known_version: v4.4.1
latest_known_version_source: https://api.github.com/repos/libressl/portable/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "libressl"
name: "LibreSSL"
kind: "software"
ecosystem: "tool"
vendor: "OpenBSD"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "4.4.0"
  algorithm: "X25519MLKEM768"
  note: "libtls prefers hybrid in 4.4; the TLS key share appeared in 4.3.0 and the primitive API in 4.2.0."
  sources:
    - url: "https://raw.githubusercontent.com/libressl/portable/master/ChangeLog"
      title: "raw.githubusercontent.com/libressl/portable/master/ChangeLog"
      published: null
      accessed: "2026-12-03"
      quote: "Use X25519MLKEM768 as the preferred group for TLSv1.3 connections in libtls."
    - url: "https://raw.githubusercontent.com/libressl/portable/master/ChangeLog"
      title: "raw.githubusercontent.com/libressl/portable/master/ChangeLog"
      published: null
      accessed: "2026-12-03"
      quote: "Support for MLKEM768_X25519 keyshare in TLS."
signatures:
  status: not-pq
  since_version: null
  algorithm: RSA or ECDSA
  note: LibreSSL portable 4.4.1’s TLS signature implementation lists RSA and ECDSA for TLS 1.2 and TLS 1.3. The browsable OpenBSD source is identical to the ssl/ssl_sigalgs.c member of that release archive. This assesses libssl/libtls handshake signatures.
  sources:
    - url: https://raw.githubusercontent.com/openbsd/src/master/lib/libssl/ssl_sigalgs.c
      title: OpenBSD libssl signature implementation, RCS revision 1.54
      published: null
      accessed: 2026-12-11
      quote: /* Sigalgs for TLSv1.3, in preference order. */ const uint16_t tls13_sigalgs[] = { SIGALG_RSA_PSS_RSAE_SHA512,
    - url: https://ftp.openbsd.org/pub/OpenBSD/LibreSSL/libressl-4.4.1-relnotes.txt
      title: LibreSSL 4.4.1 release notes
      published: null
      accessed: 2026-12-11
      quote: Fix TLS interoperability with peers sending more than 32 signature
summary: LibreSSL 4.4’s libtls prefers hybrid ML-KEM by default. LibreSSL 4.4.1 still uses classical TLS signatures. Applications configuring libssl directly can change group selection.
last_verified: 2026-12-11
confidence: "primary"
statement_hosts:
  - "raw.githubusercontent.com/libressl"
statements:
  - url: "https://raw.githubusercontent.com/libressl/portable/master/ChangeLog"
    title: "LibreSSL Portable release notes"
    published: null
    accessed: "2026-12-03"
    quote: "Support for MLKEM768_X25519 keyshare in TLS."
    publisher: "LibreSSL"
    kind: "release-notes"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/libressl/portable/master/ChangeLog
    title: raw.githubusercontent.com/libressl/portable/master/ChangeLog
    published: null
    accessed: 2026-12-03
    quote: Use X25519MLKEM768 as the preferred group for TLSv1.3 connections in libtls.
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/libressl/portable/master/ChangeLog
    title: raw.githubusercontent.com/libressl/portable/master/ChangeLog
    published: null
    accessed: 2026-12-03
    quote: Support for MLKEM768_X25519 keyshare in TLS.
    id: key-exchange-2
  - id: search-signatures-1
    url: https://raw.githubusercontent.com/openbsd/src/master/lib/libssl/ssl_sigalgs.c
    title: OpenBSD libssl signature implementation, RCS revision 1.54
    published: null
    accessed: 2026-12-11
    quote: /* Sigalgs for TLSv1.3, in preference order. */ const uint16_t tls13_sigalgs[] = { SIGALG_RSA_PSS_RSAE_SHA512,
  - id: search-signatures-2
    url: https://ftp.openbsd.org/pub/OpenBSD/LibreSSL/libressl-4.4.1-relnotes.txt
    title: LibreSSL 4.4.1 release notes
    published: null
    accessed: 2026-12-11
    quote: Fix TLS interoperability with peers sending more than 32 signature
scopes:
  - id: tls
    label: LibreSSL 4.4 libtls default groups
    operation: tls
    plane: data
    applies_when: LibreSSL 4.4 with libtls and TLS 1.3. Applications using libssl directly may override the group list.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - search-signatures-1
      - search-signatures-2
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: libtls prefers the hybrid group in 4.4. Confirm the server and peer selection rules for a deployed listener.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: server
        capability: key_exchange
        status: needs-info
        note: libtls prefers the hybrid group in 4.4. Confirm the server and peer selection rules for a deployed listener.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: client
        capability: signatures
        status: not-pq
        note: LibreSSL portable 4.4.1’s TLS signature implementation lists RSA and ECDSA for TLS 1.2 and TLS 1.3. The browsable OpenBSD source is identical to the ssl/ssl_sigalgs.c member of that release archive. This assesses libssl/libtls handshake signatures.
        basis: primary
        since_version: null
        algorithm: RSA or ECDSA
        source_refs:
          - search-signatures-1
          - search-signatures-2
      - role: server
        capability: signatures
        status: not-pq
        note: LibreSSL portable 4.4.1’s TLS signature implementation lists RSA and ECDSA for TLS 1.2 and TLS 1.3. The browsable OpenBSD source is identical to the ssl/ssl_sigalgs.c member of that release archive. This assesses libssl/libtls handshake signatures.
        basis: primary
        since_version: null
        algorithm: RSA or ECDSA
        source_refs:
          - search-signatures-1
          - search-signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: homebrew/ca-certificates
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/libressl.json
    basis: declared
---

LibreSSL 4.4’s libtls prefers hybrid ML-KEM by default. LibreSSL 4.4.1 still uses classical TLS signatures. Applications configuring libssl directly can change group selection.

## Official statements

- [LibreSSL Portable release notes](<https://raw.githubusercontent.com/libressl/portable/master/ChangeLog>) · read 2026-12-03

## Official statements

- [LibreSSL Portable release notes](<https://raw.githubusercontent.com/libressl/portable/master/ChangeLog>) · read 2026-12-03
