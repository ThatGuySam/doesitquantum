---
schema_version: 1
id: "debian-13"
name: "Debian 13"
kind: "os"
ecosystem: "os"
vendor: "Debian"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "13"
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl 3.5.9-1~deb13u1 (library default inferred from package and upstream policy), OpenSSH 1:10.0p1-7+deb13u4 (ML-KEM + X25519 preferred upstream)."
  sources:
    - url: "https://packages.debian.org/trixie/openssl"
      title: "Debian -- Details of package openssl in trixie"
      published: null
      accessed: "2026-12-03"
      quote: "Package: openssl (3.5.9-1~deb13u1)"
    - url: "https://packages.debian.org/trixie/openssh-client"
      title: "Debian -- Details of package openssh-client in trixie"
      published: null
      accessed: "2026-12-03"
      quote: "Package: openssh-client (1:10.0p1-7+deb13u4)"
    - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares."
    - url: "https://www.openssh.org/pq.html"
      title: "OpenSSH: Post-Quantum Cryptography"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA"
  note: "inherits from: openssl >= 3.5; TLS authentication needs a compatible certificate and policy."
  sources:
    - url: "https://packages.debian.org/trixie/openssl"
      title: "Debian -- Details of package openssl in trixie"
      published: null
      accessed: "2026-12-03"
      quote: "Package: openssl (3.5.9-1~deb13u1)"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
summary: "The release package index pairs OpenSSL 3.5.9-1~deb13u1 with OpenSSH 1:10.0p1-7+deb13u4."
last_verified: "2026-12-03"
confidence: "primary"
---

The release package index pairs OpenSSL 3.5.9-1~deb13u1 with OpenSSH 1:10.0p1-7+deb13u4.
