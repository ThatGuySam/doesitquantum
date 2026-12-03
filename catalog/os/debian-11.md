---
schema_version: 1
id: "debian-11"
name: "Debian 11"
kind: "os"
ecosystem: "os"
vendor: "Debian"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "inherits from: openssl 1.1.1w-0+deb11u8 (stock library predates built-in ML-KEM), OpenSSH 1:8.4p1-5+deb11u7 (experimental NTRU Prime + X25519 upstream from 8.0)."
  sources:
    - url: "https://packages.debian.org/bullseye/openssl"
      title: "Debian -- Details of package openssl in bullseye"
      published: null
      accessed: "2026-12-03"
      quote: "Package: openssl (1.1.1w-0+deb11u8)"
    - url: "https://packages.debian.org/bullseye/openssh-client"
      title: "Debian -- Details of package openssh-client in bullseye"
      published: null
      accessed: "2026-12-03"
      quote: "Package: openssh-client (1:8.4p1-5+deb11u7)"
    - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "Support for ML-KEM was added in OpenSSL 3.5."
    - url: "https://www.openssh.org/txt/release-8.0"
      title: "www.openssh.org/txt/release-8.0"
      published: null
      accessed: "2026-12-03"
      quote: "Add experimental quantum-computing resistant key exchange method"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Default TLS certificate authentication for this OS release was not established."
  sources: []
summary: "The release package index pairs OpenSSL 1.1.1w-0+deb11u8 with OpenSSH 1:8.4p1-5+deb11u7."
last_verified: "2026-12-03"
confidence: "primary"
---

The release package index pairs OpenSSL 1.1.1w-0+deb11u8 with OpenSSH 1:8.4p1-5+deb11u7.
