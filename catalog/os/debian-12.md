---
schema_version: 1
id: "debian-12"
name: "Debian 12"
kind: "os"
ecosystem: "os"
vendor: "Debian"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "needs-info"
  since_version: null
  algorithm: null
  note: "inherits from: openssl 3.0.22-1~deb12u2 (stock library predates built-in ML-KEM), OpenSSH 1:9.2p1-2+deb12u10 (sntrup761 + X25519 preferred upstream). Stock TLS and SSH have different defaults, so the OS-wide status depends on the connection."
  sources:
    - url: "https://packages.debian.org/bookworm/openssl"
      title: "Debian -- Details of package openssl in bookworm"
      published: null
      accessed: "2026-12-03"
      quote: "Package: openssl (3.0.22-1~deb12u2 and others)"
    - url: "https://packages.debian.org/bookworm/openssh-client"
      title: "Debian -- Details of package openssh-client in bookworm"
      published: null
      accessed: "2026-12-03"
      quote: "Package: openssh-client (1:9.2p1-2+deb12u10)"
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
summary: "The release package index pairs OpenSSL 3.0.22-1~deb12u2 with OpenSSH 1:9.2p1-2+deb12u10."
last_verified: "2026-12-03"
confidence: "primary"
---

The release package index pairs OpenSSL 3.0.22-1~deb12u2 with OpenSSH 1:9.2p1-2+deb12u10.
