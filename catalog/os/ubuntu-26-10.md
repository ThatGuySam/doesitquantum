---
schema_version: 1
id: "ubuntu-26-10"
name: "Ubuntu 26.10"
kind: "os"
ecosystem: "os"
vendor: "Canonical"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-default"
  since_version: "25.10"
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl 4.0.3-1ubuntu1 (library default inferred from package and upstream policy), OpenSSH 1:10.5p1-1ubuntu2 (ML-KEM + X25519 preferred upstream)."
  sources:
    - url: "https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/stonking&pocket=Release&ws.size=1"
      title: "Launchpad · openssl 4.0.3-1ubuntu1 in stonking"
      published: null
      accessed: "2026-12-03"
      quote: "openssl 4.0.3-1ubuntu1 in stonking"
    - url: "https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssh&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/stonking&pocket=Release&ws.size=1"
      title: "Launchpad · openssh 1:10.5p1-1ubuntu2 in stonking"
      published: null
      accessed: "2026-12-03"
      quote: "openssh 1:10.5p1-1ubuntu2 in stonking"
    - url: "https://docs.openssl.org/3.5/man3/SSL_CTX_set1_curves/"
      title: "SSL_CTX_set1_curves - OpenSSL Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "The DEFAULT list selects X25519MLKEM768 as one of the predicted keyshares."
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
    - url: "https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/stonking&pocket=Release&ws.size=1"
      title: "Launchpad · openssl 4.0.3-1ubuntu1 in stonking"
      published: null
      accessed: "2026-12-03"
      quote: "openssl 4.0.3-1ubuntu1 in stonking"
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      title: "raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/ssl/t1_lib.c"
      published: null
      accessed: "2026-12-03"
      quote: "TLSEXT_SIGALG_mldsa65, TLSEXT_SIGALG_mldsa87, TLSEXT_SIGALG_mldsa44,"
summary: "The release pocket pairs OpenSSL 4.0.3-1ubuntu1 with OpenSSH 1:10.5p1-1ubuntu2."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "ubuntu.com"
  - "documentation.ubuntu.com"
  - "lists.ubuntu.com"
statements:
  - url: "https://lists.ubuntu.com/archives/ubuntu-announce/2026-October/000330.html"
    title: "Ubuntu 26.10 released"
    published: "2026-10-15"
    accessed: "2026-12-03"
    quote: "post-quantum-ready package signing"
    publisher: "Canonical"
    kind: "announcement"
  - url: "https://ubuntu.com/blog/ubuntu-26-10-security"
    title: "What’s new in security for Ubuntu 26.10?"
    published: "2026-10-06"
    accessed: "2026-12-03"
    quote: "Hybrid post-quantum key exchange remains the default."
    publisher: "Canonical"
    kind: "announcement"
  - url: "https://documentation.ubuntu.com/release-notes/26.10/"
    title: "Ubuntu 26.10 release notes"
    published: null
    accessed: "2026-12-03"
    quote: "Post-quantum cryptography support (ML-DSA, SLH-DSA, and FALCON key generation, signing, and verification)."
    publisher: "Canonical"
    kind: "release-notes"
---

The release pocket pairs OpenSSL 4.0.3-1ubuntu1 with OpenSSH 1:10.5p1-1ubuntu2.

## Official statements

- [Ubuntu 26.10 released](<https://lists.ubuntu.com/archives/ubuntu-announce/2026-October/000330.html>) · 2026-10-15
- [What’s new in security for Ubuntu 26.10?](<https://ubuntu.com/blog/ubuntu-26-10-security>) · 2026-10-06
- [Ubuntu 26.10 release notes](<https://documentation.ubuntu.com/release-notes/26.10/>) · read 2026-12-03
