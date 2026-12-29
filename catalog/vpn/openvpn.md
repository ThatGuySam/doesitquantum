---
schema_version: 3
description: OpenVPN creates encrypted network tunnels between clients and servers.
description_source: https://build.openvpn.net/man/openvpn-2.7/openvpn.8.html
latest_known_version: v2.7.10
latest_known_version_source: https://api.github.com/repos/OpenVPN/openvpn/releases/latest
latest_known_version_checked: 2026-12-13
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
  note: "Headline covers the official Windows installers. Opened on 2026-12-13, the amd64 installers for 2.7.10 (SHA-256 77b20c83628280422ca04d8979ff61e5871592283231b258eec63afd1e8f3bc3) and 2.6.23 bundle OpenSSL 3.6.5, whose default group list starts with X25519MLKEM768. OpenVPN sets TLS groups only when tls-groups is configured. OpenVPN Connect 3.7.3 for Android links OpenSSL 3.5.8 the same way. Linux packages use the distribution’s OpenSSL, and mbedTLS builds and Access Server are separate. No handshake was observed, and the server must also support the group."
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
  requires: [setting]
  since_version: null
  algorithm: "ML-DSA"
  note: "The OpenSSL bundled in the official installers contains ML-DSA, and OpenVPN does not narrow the signature schemes. OpenVPN documents no ML-DSA support. The one OpenVPN-authored trace is a 2025 commit message showing log output with an ML-DSA-65 server certificate. Using it needs ML-DSA certificates on both ends’ trust path, and it was not tested on the shipped builds."
  sources:
    - url: "https://github.com/OpenVPN/openvpn/commit/5b7a1bc34c8a3f86dfcc91b7a1aa520b1c549390"
      title: "OpenVPN commit 5b7a1bc: Also print key agreement when printing negotiated details"
      published: "2025-04-09"
      accessed: "2026-12-13"
      quote: "Example output with ML-DSA-65 certificates on the server (client output):"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
    - url: "https://raw.githubusercontent.com/OpenVPN/openvpn/v2.7.10/doc/man-sections/tls-options.rst"
      title: "OpenVPN 2.7.10 peer credential configuration"
      published: null
      accessed: "2026-12-28"
      quote: "--cert file|uri\n  Local peer's signed certificate in .pem format or as a URI -- must be\n  signed by a certificate authority whose certificate is in ``--ca file``\n  in the peer configuration."
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "OpenSSL 3.5.0 TLS signature selection"
      published: null
      accessed: "2026-12-28"
      quote: "Choose an appropriate signature algorithm based on available certificates"
summary: "The official OpenVPN Windows installers for 2.7.10 and 2.6.23 bundle OpenSSL 3.6.5 and offer the X25519MLKEM768 hybrid by default. Whether a connection uses it depends on the server. Other builds follow the TLS library they are linked to, and OpenVPN’s manual still lists a classical default."
last_verified: "2026-12-13"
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
  - id: windows-openssl-pin
    url: https://raw.githubusercontent.com/microsoft/vcpkg/fc552522c802fb725096eae0db11a108133b08e7/ports/openssl/vcpkg.json
    title: vcpkg at the commit pinned by openvpn-build for 2.7.10-I001 · ports/openssl/vcpkg.json
    published: null
    accessed: 2026-12-13
    quote: '"version": "3.6.5",'
  - id: openssl-365-default-groups
    url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.6.5/ssl/t1_lib.c
    title: OpenSSL 3.6.5 · ssl/t1_lib.c
    published: null
    accessed: 2026-12-13
    quote: '"?*X25519MLKEM768 / ?*X25519:?secp256r1 / ?X448:?secp384r1:?secp521r1 / ?ffdhe2048:?ffdhe3072"'
  - id: groups-only-when-set
    url: https://raw.githubusercontent.com/OpenVPN/openvpn/v2.7.10/src/openvpn/ssl.c
    title: OpenVPN v2.7.10 · src/openvpn/ssl.c
    published: null
    accessed: 2026-12-13
    quote: if (options->tls_groups)
  - id: manual-classical-default
    url: https://raw.githubusercontent.com/OpenVPN/openvpn/v2.7.10/doc/man-sections/tls-options.rst
    title: OpenVPN v2.7.10 · doc/man-sections/tls-options.rst
    published: null
    accessed: 2026-12-13
    quote: OpenSSL 1.1+ restricts the list per default to
  - id: connect-android-openssl
    url: https://openvpn.net/connect-docs/android-release-notes.html
    title: OpenVPN Connect for Android release notes
    published: null
    accessed: 2026-12-13
    quote: OpenSSL to 3.5.8
scopes:
  - id: tls
    label: Official Windows installer, control-channel TLS
    operation: tls
    plane: control
    applies_when: The official OpenVPN Windows installer for 2.7.10 or 2.6.23, with tls-groups unset and a peer that supports the hybrid group.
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
      - windows-openssl-pin
      - openssl-365-default-groups
      - groups-only-when-set
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: The installer’s bundled OpenSSL 3.6.5 sends an X25519MLKEM768 key share by default, and OpenVPN leaves the group list alone unless tls-groups is set. Observed in the installer’s files, not in a handshake.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - groups-only-when-set
          - windows-openssl-pin
          - openssl-365-default-groups
      - role: server
        capability: key_exchange
        status: pq-default
        note: A server run from the same installer with tls-groups unset prefers X25519MLKEM768 when the client offers it. Servers on other builds follow their own TLS library and configuration.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - groups-only-when-set
          - windows-openssl-pin
          - openssl-365-default-groups
    dependency_review:
      key_exchange:
        status: complete
        note: The official Windows installer bundles OpenSSL 3.6.5, which supplies the hybrid group by default.
        source_refs:
          - windows-openssl-pin
          - openssl-365-default-groups
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: openssl
        target: tool/openssl
        version_constraint: OpenSSL bundled in the official Windows installer
        applies_when: The official OpenVPN Windows installer for 2.7.10 or 2.6.23, with tls-groups unset and a peer that supports the hybrid group
        feature: Control-channel TLS hybrid group
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
          - windows-openssl-pin
        selection: selected
        evaluation:
          status: met
          bound_version: 3.6.5 in the official Windows installer for 2.7.10
          note: OpenVPN’s build recipe pins OpenSSL 3.6.5 for this installer, and the same version string was read from the installer’s libcrypto. Other TLS backends have separate support.
          source_refs:
            - windows-openssl-pin
            - tool/openssl#default-client-keyshare
dependencies:
  - target: tool/openssl
    constraint: OpenSSL 3.6.5 bundled in the official Windows installers for 2.7.10 and 2.6.23
    usage: runtime
    basis: bundled-observed
    phase: runtime
    source: https://build.openvpn.net/downloads/releases/OpenVPN-2.7.10-I001-amd64.msi
---

The official OpenVPN Windows installers for 2.7.10 and 2.6.23 bundle OpenSSL 3.6.5 and offer the X25519MLKEM768 hybrid by default. Whether a connection uses it depends on the server. Other builds follow the TLS library they are linked to, and OpenVPN’s manual still lists a classical default.

OpenVPN Connect 3.7.3 for Android, read from a mirror copy, links OpenSSL 3.5.8 with the same default list, and OpenVPN’s release notes confirm that OpenSSL version from 3.7.2. OpenVPN’s own Linux packages use the distribution’s OpenSSL, so they offer the hybrid only where that library is 3.5 or later. Since 2.7 the log line "Control Channel" names the negotiated key agreement, which is the way to confirm a real connection.
