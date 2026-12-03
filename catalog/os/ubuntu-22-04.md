---
schema_version: 1
id: "ubuntu-22-04"
name: "Ubuntu 22.04"
kind: "os"
ecosystem: "os"
vendor: "Canonical"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "inherits from: openssl 3.0.2-0ubuntu1 (stock library predates built-in ML-KEM), OpenSSH 1:8.9p1-3 (experimental NTRU Prime + X25519 upstream from 8.0)."
  sources:
    - url: "https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssl&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/jammy&pocket=Release&ws.size=1"
      title: "Launchpad · openssl 3.0.2-0ubuntu1 in jammy"
      published: null
      accessed: "2026-12-03"
      quote: "openssl 3.0.2-0ubuntu1 in jammy"
    - url: "https://api.launchpad.net/1.0/ubuntu/+archive/primary?ws.op=getPublishedSources&source_name=openssh&exact_match=true&distro_series=https://api.launchpad.net/1.0/ubuntu/jammy&pocket=Release&ws.size=1"
      title: "Launchpad · openssh 1:8.9p1-3 in jammy"
      published: null
      accessed: "2026-12-03"
      quote: "openssh 1:8.9p1-3 in jammy"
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
summary: "The release pocket pairs OpenSSL 3.0.2-0ubuntu1 with OpenSSH 1:8.9p1-3."
last_verified: "2026-12-03"
confidence: "primary"
---

The release pocket pairs OpenSSL 3.0.2-0ubuntu1 with OpenSSH 1:8.9p1-3.
