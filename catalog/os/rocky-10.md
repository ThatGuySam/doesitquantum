---
schema_version: 1
id: "rocky-10"
name: "Rocky Linux 10"
kind: "os"
ecosystem: "os"
vendor: "Rocky Linux"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "10.1"
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl 3.5.9 (10.1 prefers hybrid groups), OpenSSH 9.9p1 (distribution crypto policy applies; SSH preference unverified)."
  sources:
    - url: "https://dl.rockylinux.org/pub/rocky/10/BaseOS/x86_64/os/Packages/o/"
      title: "Rocky Linux Repository"
      published: null
      accessed: "2026-12-03"
      quote: "openssl-3.5.9-1.el10_3.x86_64.rpm"
    - url: "https://dl.rockylinux.org/pub/rocky/10/BaseOS/x86_64/os/Packages/o/"
      title: "Rocky Linux Repository"
      published: null
      accessed: "2026-12-03"
      quote: "openssh-9.9p1-34.el10_3.rocky.0.1.x86_64.rpm"
    - url: "https://rockylinux.org/news/rocky-linux-10-1-ga-release"
      title: "Rocky Linux 10.1 Available Now - Rocky Linux"
      published: null
      accessed: "2026-12-03"
      quote: "prioritizes post-quantum over classical algorithms in OpenSSL"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA"
  note: "inherits from: openssl >= 3.5; TLS authentication needs a compatible certificate and policy."
  sources:
    - url: "https://dl.rockylinux.org/pub/rocky/10/BaseOS/x86_64/os/Packages/o/"
      title: "Rocky Linux Repository"
      published: null
      accessed: "2026-12-03"
      quote: "openssl-3.5.9-1.el10_3.x86_64.rpm"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
summary: "The BaseOS x86_64 index pairs OpenSSL 3.5.9 with OpenSSH 9.9p1."
last_verified: "2026-12-03"
confidence: "primary"
---

The BaseOS x86_64 index pairs OpenSSL 3.5.9 with OpenSSH 9.9p1.
