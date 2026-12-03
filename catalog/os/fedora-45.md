---
schema_version: 1
id: "fedora-45"
name: "Fedora 45"
kind: "os"
ecosystem: "os"
vendor: "Fedora Project"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl 4.0.3-1.fc45 (Fedora’s packaged DEFAULT policy puts the hybrid group first), OpenSSH 10.6p1-1.fc45 (ML-KEM + X25519 preferred upstream)."
  sources:
    - url: "https://packages.fedoraproject.org/pkgs/openssl/openssl/"
      title: "openssl - Fedora Packages"
      published: null
      accessed: "2026-12-03"
      quote: "Fedora 45 4.0.3-1.fc45"
    - url: "https://packages.fedoraproject.org/pkgs/openssh/openssh/"
      title: "openssh - Fedora Packages"
      published: null
      accessed: "2026-12-03"
      quote: "Fedora 45 10.6p1-1.fc45"
    - url: "https://gitlab.com/redhat-crypto/fedora-crypto-policies/-/raw/c42da77/policies/DEFAULT.pol"
      title: "gitlab.com/redhat-crypto/fedora-crypto-policies/-/raw/c42da77/policies/DEFAULT.pol"
      published: null
      accessed: "2026-12-03"
      quote: "group = MLKEM768-X25519"
    - url: "https://packages.fedoraproject.org/pkgs/crypto-policies/crypto-policies/index.html"
      title: "crypto-policies - Fedora Packages"
      published: null
      accessed: "2026-12-03"
      quote: "Fedora 45 20260713-2.gitc42da77.fc45"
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
    - url: "https://packages.fedoraproject.org/pkgs/openssl/openssl/"
      title: "openssl - Fedora Packages"
      published: null
      accessed: "2026-12-03"
      quote: "Fedora 45 4.0.3-1.fc45"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
summary: "The stable package index pairs OpenSSL 4.0.3-1.fc45 with OpenSSH 10.6p1-1.fc45."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "packages.fedoraproject.org"
statements:
  - url: "https://packages.fedoraproject.org/pkgs/crypto-policies/crypto-policies/fedora-45.html"
    title: "Fedora 45 crypto-policies changelog"
    published: null
    accessed: "2026-12-03"
    quote: "- nss: enable ML-DSA"
    publisher: "Fedora Project"
    kind: "release-notes"
---

The stable package index pairs OpenSSL 4.0.3-1.fc45 with OpenSSH 10.6p1-1.fc45.

## Official statements

- [Fedora 45 crypto-policies changelog](<https://packages.fedoraproject.org/pkgs/crypto-policies/crypto-policies/fedora-45.html>) · read 2026-12-03
