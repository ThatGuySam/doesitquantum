---
schema_version: 1
id: "ubuntu-24-04"
name: "Ubuntu 24.04"
kind: "os"
ecosystem: "os"
vendor: "Canonical"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "needs-info"
  since_version: null
  algorithm: null
  note: "inherits from: openssl 3.0.13-0ubuntu3 (stock library predates built-in ML-KEM), OpenSSH 1:9.6p1-3ubuntu13 (sntrup761 + X25519 preferred upstream). Stock TLS and SSH have different defaults, so the OS-wide status depends on the connection."
  sources:
    - url: "https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/noble&pocket=Release&ws.size=1"
      title: "Launchpad · openssl 3.0.13-0ubuntu3 in noble"
      published: null
      accessed: "2026-12-03"
      quote: "openssl 3.0.13-0ubuntu3 in noble"
    - url: "https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssh&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/noble&pocket=Release&ws.size=1"
      title: "Launchpad · openssh 1:9.6p1-3ubuntu13 in noble"
      published: null
      accessed: "2026-12-03"
      quote: "openssh 1:9.6p1-3ubuntu13 in noble"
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
summary: "The release pocket pairs OpenSSL 3.0.13-0ubuntu3 with OpenSSH 1:9.6p1-3ubuntu13."
last_verified: "2026-12-03"
confidence: "primary"
---

The release pocket pairs OpenSSL 3.0.13-0ubuntu3 with OpenSSH 1:9.6p1-3ubuntu13.
