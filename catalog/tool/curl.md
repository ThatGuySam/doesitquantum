---
schema_version: 3
description: curl is a command-line tool and library for transferring data using URLs.
description_source: https://github.com/curl/curl
latest_known_version: curl-8_24_0
latest_known_version_source: https://github.com/curl/curl/releases.atom
latest_known_version_checked: 2026-12-31
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "curl"
name: "curl / libcurl"
kind: "app"
ecosystem: "tool"
vendor: "curl Project"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "needs-info"
  since_version: null
  algorithm: null
  note: "The wolfSSL backend needs OPENSSL_EXTRA for its group list API to accept X25519MLKEM768. The standard --enable-curl build sets it. The tiny build omits it."
  sources:
    - url: "https://curl.se/libcurl/c/tls-options.html"
      title: "libcurl TLS backend support"
      published: null
      accessed: "2026-12-03"
      quote: "libcurl can use different TLS backends, selected at both build-time and runtime."
    - url: https://raw.githubusercontent.com/curl/curl/curl-8_24_0/lib/vtls/wolfssl.c
      title: curl 8.24.0 wolfSSL group selection
      published: null
      accessed: 2026-12-31
      quote: "wolfSSL_CTX_set1_groups_list() accepts PQC/hybrid groups (e.g.\n   X25519MLKEM768) that wolfSSL_CTX_set1_curves_list() rejects. It needs\n   OPENSSL_EXTRA, which wolfSSL's --enable-curl sets but --enable-curl=tiny\n   does not."
    - url: https://curl.se/libcurl/c/CURLOPT_SSL_EC_CURVES.html
      title: libcurl CURLOPT_SSL_EC_CURVES backend support
      published: null
      accessed: 2026-12-31
      quote: "This option works only with the following TLS backends: OpenSSL and wolfSSL"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The selected libcurl TLS backend, peer and credentials determine TLS authentication."
  sources:
    - url: "https://curl.se/libcurl/c/tls-options.html"
      title: "libcurl TLS backend support"
      published: null
      accessed: "2026-12-03"
      quote: "libcurl can use different TLS backends, selected at both build-time and runtime."
summary: "Hybrid key exchange depends on the TLS backend and version in your build. Run curl -V to identify them."
last_verified: "2026-12-31"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://curl.se/libcurl/c/tls-options.html
    title: libcurl TLS backend support
    published: null
    accessed: '2026-12-03'
    quote: libcurl can use different TLS backends, selected at both build-time and runtime.
    id: key-exchange-1
  - url: https://curl.se/libcurl/c/tls-options.html
    title: libcurl TLS backend support
    published: null
    accessed: '2026-12-03'
    quote: libcurl can use different TLS backends, selected at both build-time and runtime.
    id: signatures-1
  - id: curl-backends
    url: https://curl.se/docs/ssl-compared.html
    title: curl TLS library comparison
    quote: can be built to use
    published: null
    accessed: '2026-12-03'
  - id: curl-backends-table
    url: https://curl.se/docs/ssl-compared.html
    title: curl TLS library comparison
    published: null
    accessed: '2026-12-03'
    quote: GnuTLS wolfSSL mbedTLS Schannel rustls
scopes:
  - id: tls
    label: curl outbound HTTPS
    operation: tls
    plane: data
    applies_when: curl outbound HTTPS. The selected TLS backend and build determine the offered groups.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - curl-backends
    claims:
      - role: client
        capability: key_exchange
        status: needs-info
        note: The selected libcurl TLS backend and version determine the available groups and which are preferred.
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
        group: tls-backend
        target: tool/openssl
        version_constraint: Installed curl backend and version
        applies_when: curl outbound HTTPS. The selected TLS backend and build determine the offered groups.
        feature: Eligible curl TLS backend
        source_refs:
          - curl-backends
          - curl-backends-table
        selection: eligible
        evaluation:
          status: unresolved
          note: Identify the selected backend using curl -V before assigning group support.
      - id: requirement-2
        role: client
        capability: key_exchange
        group: tls-backend
        target: tool/gnutls
        version_constraint: Installed curl backend and version
        applies_when: curl outbound HTTPS. The selected TLS backend and build determine the offered groups.
        feature: Eligible curl TLS backend
        source_refs:
          - curl-backends
          - curl-backends-table
        selection: eligible
        evaluation:
          status: unresolved
          note: Identify the selected backend using curl -V before assigning group support.
      - id: requirement-3
        role: client
        capability: key_exchange
        group: tls-backend
        target: tool/wolfssl
        version_constraint: Installed curl backend and version
        applies_when: curl outbound HTTPS. The selected TLS backend and build determine the offered groups.
        feature: Eligible curl TLS backend
        source_refs:
          - curl-backends
          - curl-backends-table
        selection: eligible
        evaluation:
          status: unresolved
          note: Identify the selected backend using curl -V before assigning group support.
      - id: requirement-4
        role: client
        capability: key_exchange
        group: tls-backend
        target: tool/mbedtls
        version_constraint: Installed curl backend and version
        applies_when: curl outbound HTTPS. The selected TLS backend and build determine the offered groups.
        feature: Eligible curl TLS backend
        source_refs:
          - curl-backends
          - curl-backends-table
        selection: eligible
        evaluation:
          status: unresolved
          note: Identify the selected backend using curl -V before assigning group support.
      - id: requirement-5
        role: client
        capability: key_exchange
        group: tls-backend
        target: tool/schannel
        version_constraint: Installed curl backend and version
        applies_when: curl outbound HTTPS. The selected TLS backend and build determine the offered groups.
        feature: Eligible curl TLS backend
        source_refs:
          - curl-backends
          - curl-backends-table
        selection: eligible
        evaluation:
          status: unresolved
          note: Identify the selected backend using curl -V before assigning group support.
      - id: requirement-6
        role: client
        capability: key_exchange
        group: tls-backend
        target: crates/rustls
        version_constraint: Installed curl backend and version
        applies_when: curl outbound HTTPS. The selected TLS backend and build determine the offered groups.
        feature: Eligible curl TLS backend
        source_refs:
          - curl-backends
          - curl-backends-table
        selection: eligible
        evaluation:
          status: unresolved
          note: curl lists this backend as experimental. Determine the linked Rustls provider before applying an algorithm rating.
dependencies:
  - target: homebrew/brotli
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/curl.json
    basis: declared
  - target: homebrew/libnghttp2
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/curl.json
    basis: declared
  - target: homebrew/libnghttp3
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/curl.json
    basis: declared
  - target: homebrew/libngtcp2
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/curl.json
    basis: declared
  - target: homebrew/libpsl
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/curl.json
    basis: declared
  - target: homebrew/libssh2
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/curl.json
    basis: declared
  - target: homebrew/zstd
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/curl.json
    basis: declared
  - target: tool/openssl
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/curl.json
    basis: declared
---

Hybrid key exchange depends on the TLS backend and version in your build. Run curl -V to identify them.
