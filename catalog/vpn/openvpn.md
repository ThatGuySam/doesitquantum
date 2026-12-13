---
schema_version: 3
description: OpenVPN creates encrypted network tunnels between clients and servers.
description_source: https://build.openvpn.net/man/openvpn-2.7/openvpn.8.html
latest_known_version: v2.7.10
latest_known_version_source: https://api.github.com/repos/OpenVPN/openvpn/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "openvpn"
name: "OpenVPN"
kind: "app"
ecosystem: "vpn"
vendor: "OpenVPN"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl >= 3.5 in the OpenVPN 2 TLS backend when tls-groups is unset; mbedTLS builds and Access Server have separate versioning."
  sources:
    - url: "https://raw.githubusercontent.com/OpenVPN/openvpn/v2.7.0/src/openvpn/ssl.c"
      title: "raw.githubusercontent.com/OpenVPN/openvpn/v2.7.0/src/openvpn/ssl.c"
      published: null
      accessed: "2026-12-03"
      quote: "if (options->tls_groups)"
    - url: "https://build.openvpn.net/man/openvpn-2.7/openvpn.8.html"
      title: "build.openvpn.net/man/openvpn-2.7/openvpn.8.html"
      published: null
      accessed: "2026-12-03"
      quote: "newer hybrid key agreement algorithms like X25519MLKEM768"
    - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares."
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA"
  note: "inherits from: openssl >= 3.5 on the OpenSSL-backed TLS path with a matching certificate and enabled scheme."
  sources:
    - url: "https://raw.githubusercontent.com/OpenVPN/openvpn/v2.7.0/src/openvpn/ssl.c"
      title: "raw.githubusercontent.com/OpenVPN/openvpn/v2.7.0/src/openvpn/ssl.c"
      published: null
      accessed: "2026-12-03"
      quote: "if (options->tls_groups)"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
summary: "OpenVPN sets no TLS groups of its own. A build linked to OpenSSL 3.5 or later inherits that library’s default, which offers X25519MLKEM768. Builds on older OpenSSL or mbedTLS do not, and OpenVPN’s manual still documents a classical default list. Check the library each endpoint uses."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/OpenVPN/openvpn/v2.7.0/src/openvpn/ssl.c
    title: raw.githubusercontent.com/OpenVPN/openvpn/v2.7.0/src/openvpn/ssl.c
    published: null
    accessed: '2026-12-03'
    quote: if (options->tls_groups)
    id: key-exchange-1
  - url: https://build.openvpn.net/man/openvpn-2.7/openvpn.8.html
    title: build.openvpn.net/man/openvpn-2.7/openvpn.8.html
    published: null
    accessed: '2026-12-03'
    quote: newer hybrid key agreement algorithms like X25519MLKEM768
    id: key-exchange-2
  - url: https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/
    title: SSL_CTX_set1_curves - OpenSSL Documentation
    published: null
    accessed: '2026-12-03'
    quote: The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares.
    id: key-exchange-3
  - url: https://raw.githubusercontent.com/OpenVPN/openvpn/v2.7.0/src/openvpn/ssl.c
    title: raw.githubusercontent.com/OpenVPN/openvpn/v2.7.0/src/openvpn/ssl.c
    published: null
    accessed: '2026-12-03'
    quote: if (options->tls_groups)
    id: signatures-1
  - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
    title: raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c
    published: null
    accessed: '2026-12-03'
    quote: TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,
    id: signatures-2
scopes:
  - id: tls
    label: OpenVPN control-channel TLS
    operation: tls
    plane: control
    applies_when: OpenVPN linked to OpenSSL 3.5 or later on the assessed endpoint, with default TLS groups and a compatible peer.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - signatures-1
      - signatures-2
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: The OpenSSL default group list supplies the hybrid key share on the documented client path.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
      - role: server
        capability: key_exchange
        status: needs-info
        note: The server can use the OpenSSL group. Confirm the configured server groups and the peer offer.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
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
        applies_when: OpenVPN linked to OpenSSL 3.5 or later on the assessed endpoint, with default TLS groups and a compatible peer.
        feature: Control-channel TLS hybrid group
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
        selection: selected
        evaluation:
          status: unresolved
          note: The OpenSSL build provides this feature. OpenVPN’s other TLS backends have separate support.
---

OpenVPN sets no TLS groups of its own. A build linked to OpenSSL 3.5 or later inherits that library’s default, which offers X25519MLKEM768. Builds on older OpenSSL or mbedTLS do not, and OpenVPN’s manual still documents a classical default list. Check the library each endpoint uses.
