---
schema_version: 3
description: OpenSSL provides cryptographic libraries and a command-line toolkit for TLS and related tasks.
description_source: https://openssl-library.org/
latest_known_version: 4.1.1
latest_known_version_source: https://openssl-library.org/source/
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "openssl"
name: "OpenSSL"
kind: "software"
ecosystem: "tool"
vendor: "OpenSSL Project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "3.5.0"
  algorithm: "X25519MLKEM768"
  note: "Built-in hybrid TLS starts in 3.5; 1.1.1, 3.0 and 3.2 predate it, while 3.6, 4.0 and 4.1 retain it."
  sources:
    - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares."
    - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "Support for ML-KEM was added in OpenSSL 3.5."
    - url: "https://docs.openssl.org/3.2/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "Currently supported groups for TLSv1.3 are P-256, P-384, P-521, X25519, X448"
    - url: "https://docs.openssl.org/4.0/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "The DEFAULT list selects X25519MLKEM768"
    - url: "https://docs.openssl.org/4.1/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "The DEFAULT list selects X25519MLKEM768"
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "3.5.0"
  algorithm: "ML-DSA, SLH-DSA"
  note: "3.5 adds explicit signing with PQ keys, including ML-DSA for TLS authentication."
  sources:
    - url: "https://openssl-library.org/post/2025-04-08-openssl-35-final-release/"
      title: "OpenSSL 3.5 Final Release - Live | OpenSSL Library"
      published: "2025-04-08"
      accessed: "2026-12-03"
      quote: "Support for PQC algorithms (ML-KEM, ML-DSA and SLH-DSA)"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/doc/man7/EVP_SIGNATURE-ML-DSA.pod"
      title: "OpenSSL 3.5.0 ML-DSA-65 signing example"
      published: null
      accessed: "2026-12-28"
      quote: "EVP_SIGNATURE_fetch(NULL, \"ML-DSA-65\", NULL)"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/doc/man7/EVP_SIGNATURE-SLH-DSA.pod"
      title: "OpenSSL 3.5.0 SLH-DSA-SHA2-128s signing example"
      published: null
      accessed: "2026-12-28"
      quote: "EVP_SIGNATURE_fetch(NULL, \"SLH-DSA-SHA2-128s\", NULL)"
summary: OpenSSL 3.5+ offers hybrid ML-KEM TLS key exchange by default with compatible peers. ML-DSA TLS authentication needs matching keys, certificates and application support. Check active providers and group overrides.
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "docs.openssl.org"
statements:
  - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
    title: "SSL_CTX_set1_curves - OpenSSL Documentation"
    publisher: "OpenSSL Project"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Support for ML-KEM was added in OpenSSL 3.5."
  - url: "https://docs.openssl.org/4.0/man3/SSL_CTX_set1_curves/"
    title: "SSL_CTX_set1_curves - OpenSSL Documentation"
    publisher: "OpenSSL Project"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares."
headline_scope: default-tls-groups
scope_sources:
  - id: default-client-keyshare
    url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
    title: SSL_CTX_set1_curves - OpenSSL Documentation
    quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
    published: null
    accessed: 2026-12-03
  - id: mlkem-since
    url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
    title: SSL_CTX_set1_curves - OpenSSL Documentation
    quote: Support for ML-KEM was added in OpenSSL 3.5.
    published: null
    accessed: 2026-12-03
  - id: server-group-selection
    url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
    title: OpenSSL 3.5 · server group selection
    quote: For a TLS 1.3 server, the groups determine the selected group, but selection is more complex.
    published: null
    accessed: 2026-12-03
  - id: default-group-list-35
    url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/CHANGES.md
    title: OpenSSL 3.5.0 · CHANGES.md
    quote: "The default TLS group list setting is now set to:"
    published: null
    accessed: 2026-12-13
scopes:
  - id: default-tls-groups
    label: Default TLS groups
    operation: tls
    plane: data
    applies_when: The application uses the built-in OpenSSL 3.5 TLS 1.3 group list.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - default-client-keyshare
      - server-group-selection
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - default-client-keyshare
          - mlkem-since
        note: The built-in list predicts an X25519MLKEM768 key share for the client.
        since_version: "3.5"
        algorithm: X25519MLKEM768
      - role: server
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - server-group-selection
          - mlkem-since
          - default-group-list-35
        note: With the built-in group list, X25519MLKEM768 is alone in the first tuple, so the server selects it whenever the client offers it. A client that does not offer it gets a classical group.
        since_version: "3.5"
        algorithm: X25519MLKEM768
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: homebrew/ca-certificates
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/openssl@4.json
    basis: declared
  - target: standard/ecdh
    constraint: Pre-3.5 classical group policy or a classical fallback with compatible peers.
    usage: possible
    basis: declared
    relationship: fallback
    scope: Pre-3.5 classical group policy or a classical fallback with compatible peers.
    source: https://docs.openssl.org/3.2/man3/SSL_CTX_set1_curves/
  - target: standard/ffdhe
    constraint: Pre-3.5 classical group policy or a classical fallback with compatible peers.
    usage: possible
    basis: declared
    relationship: fallback
    scope: Pre-3.5 classical group policy or a classical fallback with compatible peers.
    source: https://docs.openssl.org/3.2/man3/SSL_CTX_set1_curves/
  - target: standard/x25519
    constraint: Pre-3.5 classical group policy or a classical fallback with compatible peers.
    usage: possible
    basis: declared
    relationship: fallback
    scope: Pre-3.5 classical group policy or a classical fallback with compatible peers.
    source: https://docs.openssl.org/3.2/man3/SSL_CTX_set1_curves/
---

OpenSSL 3.5+ offers hybrid ML-KEM TLS key exchange by default with compatible peers. ML-DSA TLS authentication needs matching keys, certificates and application support. Check active providers and group overrides.

## Official statements

- [SSL&#95;CTX&#95;set1&#95;curves - OpenSSL Documentation](<https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/>) · read 2026-12-03
- [SSL&#95;CTX&#95;set1&#95;curves - OpenSSL Documentation](<https://docs.openssl.org/4.0/man3/SSL_CTX_set1_curves/>) · read 2026-12-03
