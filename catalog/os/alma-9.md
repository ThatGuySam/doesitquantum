---
schema_version: 1
id: "alma-9"
name: "AlmaLinux 9"
kind: "os"
ecosystem: "os"
vendor: "AlmaLinux"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-opt-in"
  since_version: "9.7"
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl 3.5.9 (enable the PQ subpolicy), OpenSSH 9.9p1 (distribution crypto policy applies; SSH preference unverified)."
  sources:
    - url: "https://repo.almalinux.org/almalinux/9/BaseOS/x86_64/os/Packages/"
      title: "Index of /almalinux/9/BaseOS/x86_64/os/Packages/"
      published: null
      accessed: "2026-12-03"
      quote: "openssl-3.5.9-1.el9_9.x86_64.rpm"
    - url: "https://repo.almalinux.org/almalinux/9/BaseOS/x86_64/os/Packages/"
      title: "Index of /almalinux/9/BaseOS/x86_64/os/Packages/"
      published: null
      accessed: "2026-12-03"
      quote: "openssh-9.9p1-17.el9_9.alma.1.x86_64.rpm"
    - url: "https://wiki.almalinux.org/release-notes/9.7"
      title: "9.7 | AlmaLinux Wiki"
      published: null
      accessed: "2026-12-03"
      quote: "introduce the PQ subpolicy to enable post-quantum cryptography"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA"
  note: "inherits from: openssl >= 3.5; TLS authentication needs a compatible certificate and policy."
  sources:
    - url: "https://repo.almalinux.org/almalinux/9/BaseOS/x86_64/os/Packages/"
      title: "Index of /almalinux/9/BaseOS/x86_64/os/Packages/"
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
  - "wiki.almalinux.org"
statements:
  - url: "https://wiki.almalinux.org/release-notes/9.7"
    title: "AlmaLinux 9.7 Release Notes"
    published: "2025-11-17"
    accessed: "2026-12-03"
    quote: "The system-wide cryptographic policies introduce the PQ subpolicy to enable post-quantum cryptography (PQC) algorithms and contain many improvements to support PQC in applications."
    publisher: "AlmaLinux"
    kind: "release-notes"
---

The BaseOS x86_64 index pairs OpenSSL 3.5.9 with OpenSSH 9.9p1.

## Official statements

- [AlmaLinux 9.7 Release Notes](<https://wiki.almalinux.org/release-notes/9.7>) · 2025-11-17
