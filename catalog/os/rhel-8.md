---
schema_version: 1
id: "rhel-8"
name: "RHEL 8"
kind: "os"
ecosystem: "os"
vendor: "Red Hat"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "inherits from: openssl 1.1.1k (stock library predates built-in ML-KEM), OpenSSH 8.0p1 (distribution crypto policy applies; SSH preference unverified)."
  sources:
    - url: "https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi8/8/x86_64/baseos/os/repodata/5594fb7e08fb4371fa1aa4fea584df37a49b25557a144e4d1d036a44f23adb06-primary.xml.gz"
      title: "Red Hat UBI 8 BaseOS package metadata"
      published: null
      accessed: "2026-12-03"
      quote: "openssl-1.1.1k-19.el8_10.x86_64.rpm"
    - url: "https://cdn-ubi.redhat.com/content/public/ubi/dist/ubi8/8/x86_64/baseos/os/repodata/5594fb7e08fb4371fa1aa4fea584df37a49b25557a144e4d1d036a44f23adb06-primary.xml.gz"
      title: "Red Hat UBI 8 BaseOS package metadata"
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
summary: "Red Hat’s public UBI BaseOS index pairs OpenSSL 1.1.1k with OpenSSH 8.0p1."
last_verified: "2026-12-03"
confidence: "primary"
---

Red Hat’s public UBI BaseOS index pairs OpenSSL 1.1.1k with OpenSSH 8.0p1.
