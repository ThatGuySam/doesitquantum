---
schema_version: 1
id: "alpine-3-22"
name: "Alpine Linux 3.22"
kind: "os"
ecosystem: "os"
vendor: "Alpine Linux"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "3.22"
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl 3.5.10-r0 (library default inferred from package and upstream policy), OpenSSH 10.0_p1-r11 (ML-KEM + X25519 preferred upstream)."
  sources:
    - url: "https://pkgs.alpinelinux.org/package/v3.22/main/x86_64/openssl"
      title: "openssl - Alpine Linux packages"
      published: null
      accessed: "2026-12-03"
      quote: "Version 3.5.10-r0"
    - url: "https://pkgs.alpinelinux.org/package/v3.22/main/x86_64/openssh"
      title: "openssh - Alpine Linux packages"
      published: null
      accessed: "2026-12-03"
      quote: "Version 10.0_p1-r11"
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
    - url: "https://pkgs.alpinelinux.org/package/v3.22/main/x86_64/openssl"
      title: "openssl - Alpine Linux packages"
      published: null
      accessed: "2026-12-03"
      quote: "Version 3.5.10-r0"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
summary: "The x86_64 main repository pairs OpenSSL 3.5.10-r0 with OpenSSH 10.0_p1-r11."
last_verified: "2026-12-03"
confidence: "primary"
---

The x86_64 main repository pairs OpenSSL 3.5.10-r0 with OpenSSH 10.0_p1-r11.
