---
schema_version: 1
id: "amazon-linux-2"
name: "Amazon Linux 2"
kind: "os"
ecosystem: "os"
vendor: "Amazon Web Services"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "inherits from: openssl 1.0.2k (stock library predates built-in ML-KEM), OpenSSH 7.4p1 (predates upstream hybrid support)."
  sources:
    - url: "https://docs.aws.amazon.com/linux/al2023/ug/amzn2-al2023-ami.html"
      title: "Comparing packages installed on Amazon Linux 2 and Amazon Linux 2023 AMIs - Amazon Linux 2023Comparing packages installed on Amazon Linux 2 and Amazon Linux 2023 AMIs - Amazon Linux 2023"
      published: null
      accessed: "2026-12-03"
      quote: "openssl 1.0.2k 3.0.8"
    - url: "https://docs.aws.amazon.com/linux/al2023/ug/amzn2-al2023-ami.html"
      title: "Comparing packages installed on Amazon Linux 2 and Amazon Linux 2023 AMIs - Amazon Linux 2023Comparing packages installed on Amazon Linux 2 and Amazon Linux 2023 AMIs - Amazon Linux 2023"
      published: null
      accessed: "2026-12-03"
      quote: "openssh 7.4p1 8.7p1"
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
summary: "Amazon’s base AMI comparison pairs OpenSSL 1.0.2k with OpenSSH 7.4p1."
last_verified: "2026-12-03"
confidence: "primary"
---

Amazon’s base AMI comparison pairs OpenSSL 1.0.2k with OpenSSH 7.4p1.
