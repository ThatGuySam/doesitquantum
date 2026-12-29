---
schema_version: 3
description: Ruby is a general-purpose programming language.
description_source: https://www.ruby-lang.org/en/about/
latest_known_version: 4.0.10
latest_known_version_source: https://www.ruby-lang.org/en/downloads/
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "ruby"
name: "Ruby / OpenSSL"
kind: "runtime"
ecosystem: "runtime"
vendor: "Ruby Project"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl >= 3.5; Ruby 3.2, 3.3, 3.4 and 4.0 have different default gem versions and may link to alternative libraries."
  sources:
    - url: "https://raw.githubusercontent.com/ruby/openssl/master/README.md"
      title: "raw.githubusercontent.com/ruby/openssl/master/README.md"
      published: null
      accessed: "2026-12-03"
      quote: "provides access to SSL/TLS and general-purpose cryptography based on the OpenSSL library."
    - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares."
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: null
  algorithm: "ML-DSA"
  note: "inherits from: openssl >= 3.5 on the OpenSSL-backed TLS path with a matching certificate and enabled scheme."
  sources:
    - url: "https://raw.githubusercontent.com/ruby/openssl/master/README.md"
      title: "raw.githubusercontent.com/ruby/openssl/master/README.md"
      published: null
      accessed: "2026-12-03"
      quote: "provides access to SSL/TLS and general-purpose cryptography based on the OpenSSL library."
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
    - url: "https://raw.githubusercontent.com/ruby/openssl/528721abbb74807fe040a656fc1a78ca0f40e201/ext/openssl/ossl_ssl.c"
      title: "Ruby OpenSSL SSLContext credential API"
      published: null
      accessed: "2026-12-28"
      quote: "ctx.add_certificate(certificate, pkey [, extra_certs]) -> self"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "OpenSSL 3.5.0 TLS signature selection"
      published: null
      accessed: "2026-12-28"
      quote: "Choose an appropriate signature algorithm based on available certificates"
summary: "Check the Ruby/OpenSSL gem and the loaded SSL library."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/ruby/openssl/master/README.md
    title: raw.githubusercontent.com/ruby/openssl/master/README.md
    published: null
    accessed: '2026-12-03'
    quote: provides access to SSL/TLS and general-purpose cryptography based on the OpenSSL library.
    id: key-exchange-1
  - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
    title: SSL_CTX_set1_curves - OpenSSL Documentation
    published: null
    accessed: '2026-12-03'
    quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/ruby/openssl/master/README.md
    title: raw.githubusercontent.com/ruby/openssl/master/README.md
    published: null
    accessed: '2026-12-03'
    quote: provides access to SSL/TLS and general-purpose cryptography based on the OpenSSL library.
    id: signatures-1
  - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
    title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
    published: null
    accessed: '2026-12-03'
    quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    id: signatures-2
scopes:
  - id: tls
    label: Ruby/OpenSSL TLS binding
    operation: tls
    plane: data
    applies_when: Ruby/OpenSSL linked to OpenSSL 3.5 or later, using its stock TLS groups.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - signatures-2
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: A client using the stated build gets the default OpenSSL hybrid key share.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: server
        capability: key_exchange
        status: needs-info
        note: The named OpenSSL version supplies the hybrid group. Confirm the listener and peer group selection.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: openssl
        target: tool/openssl
        version_constraint: OpenSSL 3.5 or later
        applies_when: Ruby/OpenSSL linked to OpenSSL 3.5 or later, using its stock TLS groups.
        feature: Selected OpenSSL TLS implementation
        source_refs:
          - key-exchange-1
          - key-exchange-2
        selection: selected
        evaluation:
          status: unresolved
          note: The required TLS feature is supplied by OpenSSL on this path. Check the loaded library and group policy.
dependencies:
  - target: rubygems/openssl
    constraint: Ruby TLS via the OpenSSL gem where installed
    basis: declared
    usage: possible
    phase: runtime
    source: https://raw.githubusercontent.com/ruby/openssl/v4.0.2/README.md
---

Check the Ruby/OpenSSL gem and the loaded SSL library.
