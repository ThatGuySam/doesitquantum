---
schema_version: 1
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
summary: "Inspect the control-channel TLS group and the library used by each endpoint."
last_verified: "2026-12-03"
confidence: "primary"
---

Inspect the control-channel TLS group and the library used by each endpoint.
