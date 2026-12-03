---
schema_version: 1
id: "rhel-9"
name: "RHEL 9"
kind: "os"
ecosystem: "os"
vendor: "Red Hat"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-opt-in"
  since_version: "9.7"
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl 3.5.9 (enable the PQ subpolicy), OpenSSH 9.9p1 (distribution crypto policy applies; SSH preference unverified)."
  sources:
    - url: "https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi9/9/x86_64/baseos/os/repodata/896aecb05a4c78c1c865e9d3509aaef01574c1dffa63579a275dfc725679baf0-primary.xml.gz"
      title: "Red Hat UBI 9 BaseOS package metadata"
      published: null
      accessed: "2026-12-03"
      quote: "openssl-3.5.9-1.el9_9.x86_64.rpm"
    - url: "https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi9/9/x86_64/baseos/os/repodata/896aecb05a4c78c1c865e9d3509aaef01574c1dffa63579a275dfc725679baf0-primary.xml.gz"
      title: "Red Hat UBI 9 BaseOS package metadata"
      published: null
      accessed: "2026-12-03"
      quote: "openssh-9.9p1-17.el9_9.x86_64.rpm"
    - url: "https://access.redhat.com/security/pqc/rhel"
      title: "Red Hat Enterprise Linux - Post-Quantum Cryptography | Red Hat Customer Portal"
      published: null
      accessed: "2026-12-03"
      quote: "RHEL 9.7+ supports opt-in configuration"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA"
  note: "inherits from: openssl >= 3.5; TLS authentication needs a compatible certificate and policy."
  sources:
    - url: "https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi9/9/x86_64/baseos/os/repodata/896aecb05a4c78c1c865e9d3509aaef01574c1dffa63579a275dfc725679baf0-primary.xml.gz"
      title: "Red Hat UBI 9 BaseOS package metadata"
      published: null
      accessed: "2026-12-03"
      quote: "openssl-3.5.9-1.el9_9.x86_64.rpm"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
summary: "Red Hat’s public UBI BaseOS index pairs OpenSSL 3.5.9 with OpenSSH 9.9p1."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "access.redhat.com"
statements:
  - url: "https://access.redhat.com/security/pqc/rhel"
    title: "Red Hat Enterprise Linux - Post-Quantum Cryptography - Red Hat Customer Portal"
    publisher: "Red Hat"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "RHEL 9.7+ supports opt-in configuration using the system-wide cryptographic policy command DEFAULT:PQ."
---

Red Hat’s public UBI BaseOS index pairs OpenSSL 3.5.9 with OpenSSH 9.9p1.

## Official statements

- [Red Hat Enterprise Linux - Post-Quantum Cryptography - Red Hat Customer Portal](<https://access.redhat.com/security/pqc/rhel>) · read 2026-12-03
