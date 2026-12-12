---
schema_version: 3
description: Wget downloads files over the network from a command line.
description_source: https://www.gnu.org/software/wget/
latest_known_version: 1.25.0
latest_known_version_source: https://ftp.gnu.org/gnu/wget/
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "wget"
name: "GNU Wget"
kind: "app"
ecosystem: "tool"
vendor: "GNU Project"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: pq-opt-in
  since_version: null
  algorithm: X25519MLKEM768 (OpenSSL backend)
  note: GNU Wget 1.25.0 can be built with OpenSSL 3.5 or newer by selecting its OpenSSL backend. That backend supplies the default X25519MLKEM768 key share if the peer supports it. The default Wget build selects GnuTLS, where build options and priorities determine PQ support.
  sources:
    - url: https://git.savannah.gnu.org/cgit/wget.git/plain/configure.ac?h=v1.25.0
      title: GNU Wget 1.25.0 configure.ac
      published: null
      accessed: 2026-12-11
      quote: specify SSL backend. GNU TLS is the default.
    - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
      title: OpenSSL 3.5 TLS supported groups
      published: null
      accessed: 2026-12-11
      quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
signatures:
  status: pq-opt-in
  since_version: null
  algorithm: ML-DSA
  note: Wget can authenticate an ML-DSA TLS endpoint with its OpenSSL 3.5+ backend when the server is provisioned with a matching certificate chain that the client trusts. The default GnuTLS backend also has a separate build and library version dependency.
  sources:
    - url: https://git.savannah.gnu.org/cgit/wget.git/plain/configure.ac?h=v1.25.0
      title: GNU Wget 1.25.0 configure.ac
      published: null
      accessed: 2026-12-11
      quote: specify SSL backend. GNU TLS is the default.
    - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
      title: OpenSSL 3.5.0 TLS signature preferences
      published: null
      accessed: 2026-12-11
      quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    - url: https://raw.githubusercontent.com/gnutls/gnutls/3.8.10/NEWS
      title: GnuTLS 3.8.10 release notes
      published: null
      accessed: 2026-12-11
      quote: ML-DSA signatures can now be used in TLS
summary: GNU Wget 1.25.0 can negotiate hybrid key exchange and verify ML-DSA certificates with its OpenSSL 3.5+ backend and a compatible server. Other builds can differ.
last_verified: 2026-12-11
confidence: "primary"
headline_scope: https-openssl
scope_sources:
  - url: https://raw.githubusercontent.com/mirror/wget/master/configure.ac
    title: raw.githubusercontent.com/mirror/wget/master/configure.ac
    published: null
    accessed: 2026-12-03
    quote: GNU TLS is the default.
    id: key-exchange-1
  - id: search-key-exchange-1
    url: https://git.savannah.gnu.org/cgit/wget.git/plain/configure.ac?h=v1.25.0
    title: GNU Wget 1.25.0 configure.ac
    published: null
    accessed: 2026-12-11
    quote: specify SSL backend. GNU TLS is the default.
  - id: search-key-exchange-2
    url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
    title: OpenSSL 3.5 TLS supported groups
    published: null
    accessed: 2026-12-11
    quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
  - id: search-signatures-1
    url: https://git.savannah.gnu.org/cgit/wget.git/plain/configure.ac?h=v1.25.0
    title: GNU Wget 1.25.0 configure.ac
    published: null
    accessed: 2026-12-11
    quote: specify SSL backend. GNU TLS is the default.
  - id: search-signatures-2
    url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
    title: OpenSSL 3.5.0 TLS signature preferences
    published: null
    accessed: 2026-12-11
    quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
  - id: search-signatures-3
    url: https://raw.githubusercontent.com/gnutls/gnutls/3.8.10/NEWS
    title: GnuTLS 3.8.10 release notes
    published: null
    accessed: 2026-12-11
    quote: ML-DSA signatures can now be used in TLS
scopes:
  - id: tls
    label: Wget outbound HTTPS
    operation: tls
    plane: data
    applies_when: The installed HTTPS backend or its TLS group settings are unknown.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: client
        capability: key_exchange
        status: needs-info
        note: Wget names GNU TLS as the default build backend. The executable’s linked library and group policy still need verification.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: gnutls
        target: tool/gnutls
        version_constraint: Installed Wget build linked to GnuTLS
        applies_when: Read wget --version and check the linked TLS library.
        feature: Default Wget TLS build backend
        source_refs:
          - key-exchange-1
        selection: eligible
        evaluation:
          status: unresolved
          note: Verify the linked library and policy.
  - id: https-openssl
    label: GNU Wget HTTPS with OpenSSL 3.5+
    operation: tls
    plane: data
    roles:
      - client
    applies_when: GNU Wget 1.25.0 can negotiate hybrid key exchange and verify ML-DSA certificates with its OpenSSL 3.5+ backend and a compatible server. Other builds can differ.
    role_coverage: complete
    role_source_refs:
      - search-key-exchange-1
      - search-key-exchange-2
      - search-signatures-1
      - search-signatures-2
      - search-signatures-3
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: Select the OpenSSL backend when building Wget and use OpenSSL 3.5+ with a compatible peer.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - search-key-exchange-1
          - search-key-exchange-2
      - role: client
        capability: signatures
        status: pq-opt-in
        note: Wget can authenticate an ML-DSA TLS endpoint with its OpenSSL 3.5+ backend when the server is provisioned with a matching certificate chain that the client trusts. The default GnuTLS backend also has a separate build and library version dependency.
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - search-signatures-1
          - search-signatures-2
          - search-signatures-3
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: homebrew/gettext
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/wget.json
    basis: declared
  - target: homebrew/libidn2
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/wget.json
    basis: declared
  - target: homebrew/libpsl
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/wget.json
    basis: declared
  - target: homebrew/libunistring
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/wget.json
    basis: declared
  - target: tool/openssl
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/wget.json
    basis: declared
---

GNU Wget 1.25.0 can negotiate hybrid key exchange and verify ML-DSA certificates with its OpenSSL 3.5+ backend and a compatible server. Other builds can differ.
