---
schema_version: 1
id: "alpine-3-20"
name: "Alpine Linux 3.20"
kind: "os"
ecosystem: "os"
vendor: "Alpine Linux"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "needs-info"
  since_version: null
  algorithm: null
  note: "inherits from: openssl 3.3.7-r0 (stock library predates built-in ML-KEM), OpenSSH 9.7_p1-r6 (sntrup761 + X25519 preferred upstream). Stock TLS and SSH have different defaults, so the OS-wide status depends on the connection."
  sources:
    - url: "https://pkgs.alpinelinux.org/package/v3.20/main/x86_64/openssl"
      title: "openssl - Alpine Linux packages"
      published: null
      accessed: "2026-12-03"
      quote: "Version 3.3.7-r0"
    - url: "https://pkgs.alpinelinux.org/package/v3.20/main/x86_64/openssh"
      title: "openssh - Alpine Linux packages"
      published: null
      accessed: "2026-12-03"
      quote: "Version 9.7_p1-r6"
    - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "Support for ML-KEM was added in OpenSSL 3.5."
    - url: "https://www.openssh.org/pq.html"
      title: "OpenSSH: Post-Quantum Cryptography"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Default TLS certificate authentication for this OS release was not established."
  sources: []
summary: "The x86_64 main repository pairs OpenSSL 3.3.7-r0 with OpenSSH 9.7_p1-r6."
last_verified: "2026-12-03"
confidence: "primary"
---

The x86_64 main repository pairs OpenSSL 3.3.7-r0 with OpenSSH 9.7_p1-r6.
