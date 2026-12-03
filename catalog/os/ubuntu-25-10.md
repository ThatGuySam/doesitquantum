---
schema_version: 1
id: "ubuntu-25-10"
name: "Ubuntu 25.10"
kind: "os"
ecosystem: "os"
vendor: "Canonical"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "25.10"
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl 3.5.3-1ubuntu2 (Canonical documents the stock preference), OpenSSH 1:10.0p1-5ubuntu5 (ML-KEM + X25519 preferred upstream)."
  sources:
    - url: "https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/questing&pocket=Release&ws.size=1"
      title: "Launchpad · openssl 3.5.3-1ubuntu2 in questing"
      published: null
      accessed: "2026-12-03"
      quote: "openssl 3.5.3-1ubuntu2 in questing"
    - url: "https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssh&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/questing&pocket=Release&ws.size=1"
      title: "Launchpad · openssh 1:10.0p1-5ubuntu5 in questing"
      published: null
      accessed: "2026-12-03"
      quote: "openssh 1:10.0p1-5ubuntu5 in questing"
    - url: "https://ubuntu.com/blog/ubuntu-25-10-security-updates"
      title: "What’s new in security for Ubuntu 25.10? | Ubuntu"
      published: null
      accessed: "2026-12-03"
      quote: "The default TLS configuration prefers hybrid post-quantum KEM groups"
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
    - url: "https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/questing&pocket=Release&ws.size=1"
      title: "Launchpad · openssl 3.5.3-1ubuntu2 in questing"
      published: null
      accessed: "2026-12-03"
      quote: "openssl 3.5.3-1ubuntu2 in questing"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
summary: "The release pocket pairs OpenSSL 3.5.3-1ubuntu2 with OpenSSH 1:10.0p1-5ubuntu5."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "ubuntu.com"
statements:
  - url: "https://ubuntu.com/blog/ubuntu-25-10-security-updates"
    title: "What’s new in security for Ubuntu 25.10?"
    published: "2025-10-21"
    accessed: "2026-12-03"
    quote: "The default TLS configuration prefers hybrid post-quantum KEM groups, balancing future security with present-day compatibility."
    publisher: "Canonical"
    kind: "announcement"
---

The release pocket pairs OpenSSL 3.5.3-1ubuntu2 with OpenSSH 1:10.0p1-5ubuntu5.

## Official statements

- [What’s new in security for Ubuntu 25.10?](<https://ubuntu.com/blog/ubuntu-25-10-security-updates>) · 2025-10-21
