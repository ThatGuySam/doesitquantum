---
schema_version: 1
id: "alma-10"
name: "AlmaLinux 10"
kind: "os"
ecosystem: "os"
vendor: "AlmaLinux"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl 3.5.9 under the verified 10.3 DEFAULT policy; OpenSSH 9.9p1 is packaged alongside it."
  sources:
    - url: "https://repo.almalinux.org/almalinux/10/BaseOS/x86_64/os/Packages/"
      title: "Index of /almalinux/10/BaseOS/x86_64/os/Packages/"
      published: null
      accessed: "2026-12-03"
      quote: "openssl-3.5.9-1.el10_3.alma.1.x86_64.rpm"
    - url: "https://repo.almalinux.org/almalinux/10/BaseOS/x86_64/os/Packages/"
      title: "Index of /almalinux/10/BaseOS/x86_64/os/Packages/"
      published: null
      accessed: "2026-12-03"
      quote: "openssh-9.9p1-34.el10_3.alma.1.x86_64.rpm"
    - url: "https://repo.almalinux.org/almalinux/10/BaseOS/x86_64/os/Packages/crypto-policies-20260811-1.git4dcd294.el10.alma.1.noarch.rpm"
      title: "AlmaLinux 10 crypto-policies RPM · shipped DEFAULT policy"
      published: null
      accessed: "2026-12-03"
      quote: "group = MLKEM768-X25519 P256-MLKEM768"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA"
  note: "inherits from: openssl >= 3.5; TLS authentication needs a compatible certificate and policy."
  sources:
    - url: "https://repo.almalinux.org/almalinux/10/BaseOS/x86_64/os/Packages/"
      title: "Index of /almalinux/10/BaseOS/x86_64/os/Packages/"
      published: null
      accessed: "2026-12-03"
      quote: "openssl-3.5.9-1.el10_3.alma.1.x86_64.rpm"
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
  - url: "https://wiki.almalinux.org/release-notes/10.1.html"
    title: "AlmaLinux 10.1 Release Notes"
    published: "2025-11-24"
    accessed: "2026-12-03"
    quote: "The system-wide cryptographic policies enable post-quantum cryptography (PQC) algorithms in all policies by default."
    publisher: "AlmaLinux"
    kind: "release-notes"
---

The BaseOS x86_64 index pairs OpenSSL 3.5.9 with OpenSSH 9.9p1.

## Official statements

- [AlmaLinux 10.1 Release Notes](<https://wiki.almalinux.org/release-notes/10.1.html>) · 2025-11-24
