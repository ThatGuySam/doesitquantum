---
schema_version: 1
id: "arch-linux"
name: "Arch Linux"
kind: "os"
ecosystem: "os"
vendor: "Arch Linux"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl 4.1.1-1 (library default inferred from package and upstream policy), OpenSSH 10.6p2-1 (ML-KEM + X25519 preferred upstream)."
  sources:
    - url: "https://archlinux.org/packages/core/x86_64/openssl/json/"
      title: "archlinux.org/packages/core/x86_64/openssl/json/"
      published: null
      accessed: "2026-12-03"
      quote: "openssl-4.1.1-1-x86_64.pkg.tar.zst"
    - url: "https://archlinux.org/packages/core/x86_64/openssh/json/"
      title: "archlinux.org/packages/core/x86_64/openssh/json/"
      published: null
      accessed: "2026-12-03"
      quote: "openssh-10.6p2-1-x86_64.pkg.tar.zst"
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
    - url: "https://archlinux.org/packages/core/x86_64/openssl/json/"
      title: "archlinux.org/packages/core/x86_64/openssl/json/"
      published: null
      accessed: "2026-12-03"
      quote: "openssl-4.1.1-1-x86_64.pkg.tar.zst"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
summary: "The rolling x86_64 core repository pairs OpenSSL 4.1.1-1 with OpenSSH 10.6p2-1."
last_verified: "2026-12-03"
confidence: "primary"
---

The rolling x86_64 core repository pairs OpenSSL 4.1.1-1 with OpenSSH 10.6p2-1.
