---
schema_version: 1
id: "alma-8"
name: "AlmaLinux 8"
kind: "os"
ecosystem: "os"
vendor: "AlmaLinux"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "inherits from: openssl 1.1.1k (stock library predates built-in ML-KEM), OpenSSH 8.0p1 (distribution crypto policy applies; SSH preference unverified)."
  sources:
    - url: "https://repo.almalinux.org/almalinux/8/BaseOS/x86_64/os/Packages/"
      title: "Index of /almalinux/8/BaseOS/x86_64/os/Packages/"
      published: null
      accessed: "2026-12-03"
      quote: "openssl-1.1.1k-19.el8_10.x86_64.rpm"
    - url: "https://repo.almalinux.org/almalinux/8/BaseOS/x86_64/os/Packages/"
      title: "Index of /almalinux/8/BaseOS/x86_64/os/Packages/"
      published: null
      accessed: "2026-12-03"
      quote: "openssh-8.0p1-35.el8_10.x86_64.rpm"
    - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "Support for ML-KEM was added in OpenSSL 3.5."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Default TLS certificate authentication for this OS release was not established."
  sources: []
summary: "The BaseOS x86_64 index pairs OpenSSL 1.1.1k with OpenSSH 8.0p1."
last_verified: "2026-12-03"
confidence: "primary"
---

The BaseOS x86_64 index pairs OpenSSL 1.1.1k with OpenSSH 8.0p1.
