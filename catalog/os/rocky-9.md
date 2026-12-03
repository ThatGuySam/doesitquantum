---
schema_version: 1
id: "rocky-9"
name: "Rocky Linux 9"
kind: "os"
ecosystem: "os"
vendor: "Rocky Linux"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-opt-in"
  since_version: "9.7"
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl 3.5.9 (enable the PQ subpolicy), OpenSSH 9.9p1 (distribution crypto policy applies; SSH preference unverified)."
  sources:
    - url: "https://dl.rockylinux.org/pub/rocky/9/BaseOS/x86_64/os/Packages/o/"
      title: "Rocky Linux Repository"
      published: null
      accessed: "2026-12-03"
      quote: "openssl-3.5.9-1.el9_9.x86_64.rpm"
    - url: "https://dl.rockylinux.org/pub/rocky/9/BaseOS/x86_64/os/Packages/o/"
      title: "Rocky Linux Repository"
      published: null
      accessed: "2026-12-03"
      quote: "openssh-9.9p1-17.el9_9.rocky.0.1.x86_64.rpm"
    - url: "https://docs.rockylinux.org/latest/releases/release_notes/9_7/"
      title: "Release 9.7 - Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "through the new PQ subpolicy"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA"
  note: "inherits from: openssl >= 3.5; TLS authentication needs a compatible certificate and policy."
  sources:
    - url: "https://dl.rockylinux.org/pub/rocky/9/BaseOS/x86_64/os/Packages/o/"
      title: "Rocky Linux Repository"
      published: null
      accessed: "2026-12-03"
      quote: "openssl-3.5.9-1.el9_9.x86_64.rpm"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
summary: "The BaseOS x86_64 index pairs OpenSSL 3.5.9 with OpenSSH 9.9p1."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "rockylinux.org"
statements:
  - url: "https://rockylinux.org/news/rocky-linux-9-8-ga-release"
    title: "Rocky Linux 9.8 Available Now"
    published: "2026-05-27"
    accessed: "2026-12-03"
    quote: "GnuTLS 3.8.10 with ML-KEM hybrid key exchange and ML-DSA post-quantum (PQ) algorithms"
    publisher: "Rocky Linux"
    kind: "release-notes"
---

The BaseOS x86_64 index pairs OpenSSL 3.5.9 with OpenSSH 9.9p1.

## Official statements

- [Rocky Linux 9.8 Available Now](<https://rockylinux.org/news/rocky-linux-9-8-ga-release>) · 2026-05-27
