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
  requires: [flag]
  since_version: null
  algorithm: X25519MLKEM768 (OpenSSL backend)
  note: "Select an OpenSSL 3.5+ backend when building GNU Wget 1.25.0. For example, Homebrew passes --with-ssl=openssl and uses OpenSSL 4. The OpenSSL default group list offers X25519MLKEM768 with a compatible TLS 1.3 peer. The default GNU Wget build selects GnuTLS."
  sources:
    - url: "https://gitlab.com/gnuwget/wget/-/raw/v1.25.0/configure.ac"
      title: "GNU Wget 1.25.0 SSL backend build option"
      published: "2024-11-10"
      accessed: "2026-12-29"
      quote: "[--with-ssl={gnutls,openssl,no}], [specify SSL backend. GNU TLS is the default.]"
    - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
      title: OpenSSL 3.5 TLS supported groups
      published: null
      accessed: 2026-12-11
      quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
    - url: "https://raw.githubusercontent.com/Homebrew/homebrew-core/0a8ac052e32b52b3d0aca4be36b7af3f4da31280/Formula/w/wget.rb"
      title: "Homebrew GNU Wget 1.25.0 build configuration"
      published: null
      accessed: "2026-12-28"
      quote: "\"--with-ssl=openssl\","
    - url: "https://raw.githubusercontent.com/Homebrew/homebrew-core/0a8ac052e32b52b3d0aca4be36b7af3f4da31280/Formula/w/wget.rb"
      title: "Homebrew Wget TLS library dependency"
      published: null
      accessed: "2026-12-28"
      quote: "depends_on \"openssl@4\""
signatures:
  status: pq-opt-in
  requires: [flag]
  since_version: null
  algorithm: ML-DSA
  note: "GNU Wget 1.25.0 can authenticate an ML-DSA TLS server with the OpenSSL 3.5+ backend and a trusted server certificate chain. Homebrew selects OpenSSL 4 at build time with --with-ssl=openssl. The default GnuTLS build has separate version and configuration requirements."
  sources:
    - url: "https://gitlab.com/gnuwget/wget/-/raw/v1.25.0/configure.ac"
      title: "GNU Wget 1.25.0 SSL backend build option"
      published: "2024-11-10"
      accessed: "2026-12-29"
      quote: "[--with-ssl={gnutls,openssl,no}], [specify SSL backend. GNU TLS is the default.]"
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
    - url: "https://raw.githubusercontent.com/Homebrew/homebrew-core/0a8ac052e32b52b3d0aca4be36b7af3f4da31280/Formula/w/wget.rb"
      title: "Homebrew GNU Wget 1.25.0 build configuration"
      published: null
      accessed: "2026-12-28"
      quote: "\"--with-ssl=openssl\","
    - url: "https://raw.githubusercontent.com/Homebrew/homebrew-core/0a8ac052e32b52b3d0aca4be36b7af3f4da31280/Formula/w/wget.rb"
      title: "Homebrew Wget TLS library dependency"
      published: null
      accessed: "2026-12-28"
      quote: "depends_on \"openssl@4\""
    - url: "https://gitlab.com/gnuwget/wget/-/raw/v1.25.0/doc/wget.texi"
      title: "GNU Wget 1.25.0 CA bundle option"
      published: "2024-11-10"
      accessed: "2026-12-29"
      quote: "Without this option Wget looks for CA certificates at the\nsystem-specified locations, chosen at OpenSSL installation time."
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
    url: "https://gitlab.com/gnuwget/wget/-/raw/v1.25.0/configure.ac"
    title: "GNU Wget 1.25.0 SSL backend build option"
    published: "2024-11-10"
    accessed: "2026-12-29"
    quote: "[--with-ssl={gnutls,openssl,no}], [specify SSL backend. GNU TLS is the default.]"
  - id: search-key-exchange-2
    url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
    title: OpenSSL 3.5 TLS supported groups
    published: null
    accessed: 2026-12-11
    quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
  - id: search-signatures-1
    url: "https://gitlab.com/gnuwget/wget/-/raw/v1.25.0/configure.ac"
    title: "GNU Wget 1.25.0 SSL backend build option"
    published: "2024-11-10"
    accessed: "2026-12-29"
    quote: "[--with-ssl={gnutls,openssl,no}], [specify SSL backend. GNU TLS is the default.]"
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
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/Homebrew/homebrew-core/0a8ac052e32b52b3d0aca4be36b7af3f4da31280/Formula/w/wget.rb"
    title: "Homebrew GNU Wget 1.25.0 build configuration"
    published: null
    accessed: "2026-12-28"
    quote: "\"--with-ssl=openssl\","
  - id: "key-exchange-setup-2"
    url: "https://raw.githubusercontent.com/Homebrew/homebrew-core/0a8ac052e32b52b3d0aca4be36b7af3f4da31280/Formula/w/wget.rb"
    title: "Homebrew Wget TLS library dependency"
    published: null
    accessed: "2026-12-28"
    quote: "depends_on \"openssl@4\""
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/Homebrew/homebrew-core/0a8ac052e32b52b3d0aca4be36b7af3f4da31280/Formula/w/wget.rb"
    title: "Homebrew GNU Wget 1.25.0 build configuration"
    published: null
    accessed: "2026-12-28"
    quote: "\"--with-ssl=openssl\","
  - id: "signatures-setup-2"
    url: "https://raw.githubusercontent.com/Homebrew/homebrew-core/0a8ac052e32b52b3d0aca4be36b7af3f4da31280/Formula/w/wget.rb"
    title: "Homebrew Wget TLS library dependency"
    published: null
    accessed: "2026-12-28"
    quote: "depends_on \"openssl@4\""
  - id: "signatures-setup-3"
    url: "https://gitlab.com/gnuwget/wget/-/raw/v1.25.0/doc/wget.texi"
    title: "GNU Wget 1.25.0 CA bundle option"
    published: "2024-11-10"
    accessed: "2026-12-29"
    quote: "Without this option Wget looks for CA certificates at the\nsystem-specified locations, chosen at OpenSSL installation time."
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
          - key-exchange-setup
          - key-exchange-setup-2
      - role: client
        capability: signatures
        status: pq-opt-in
        note: "GNU Wget 1.25.0 can authenticate an ML-DSA TLS server with the OpenSSL 3.5+ backend and a trusted server certificate chain. Homebrew selects OpenSSL 4 at build time with --with-ssl=openssl. The default GnuTLS build has separate version and configuration requirements."
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - search-signatures-1
          - search-signatures-2
          - search-signatures-3
          - signatures-setup
          - signatures-setup-2
          - signatures-setup-3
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
