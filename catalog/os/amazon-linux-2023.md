---
schema_version: 1
id: "amazon-linux-2023"
name: "Amazon Linux 2023"
kind: "os"
ecosystem: "os"
vendor: "Amazon Web Services"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "pq-opt-in"
  since_version: "2023.12"
  algorithm: "X25519MLKEM768"
  note: "inherits from: openssl 3.5.8 (apply the PQ subpolicy), OpenSSH 9.9p1 (check the SSH crypto policy separately)."
  sources:
    - url: "https://docs.aws.amazon.com/linux/al2023/release-notes/all-packages-AL2023.12.html"
      title: "Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023"
      published: null
      accessed: "2026-12-03"
      quote: "3.5.8-1.amzn2023.0.3"
    - url: "https://docs.aws.amazon.com/linux/al2023/release-notes/all-packages-AL2023.12.html"
      title: "Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023Amazon Linux 2023 RPM packages as of the 2023.12.20261021 release - Amazon Linux 2023"
      published: null
      accessed: "2026-12-03"
      quote: "9.9p1-10.amzn2023.0.2"
    - url: "https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html"
      title: "Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023"
      published: null
      accessed: "2026-12-03"
      quote: "After applying the PQ subpolicy, hybrid post-quantum key exchange"
    - url: "https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html"
      title: "Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023"
      published: null
      accessed: "2026-12-03"
      quote: "AL2023.12 or higher"
signatures:
  status: "pq-opt-in"
  since_version: "2023.12"
  algorithm: "ML-DSA"
  note: "Enable the PQ policy and provision matching credentials."
  sources:
    - url: "https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html"
      title: "Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023"
      published: null
      accessed: "2026-12-03"
      quote: "post-quantum digital signatures using the Module-Lattice-Based Digital Signature Standard"
summary: "The 2023.12.20261021 package snapshot pairs OpenSSL 3.5.8 with OpenSSH 9.9p1."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "docs.aws.amazon.com"
statements:
  - url: "https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html"
    title: "Enable Post-Quantum Cryptography (PQC) on AL2023 - Amazon Linux 2023"
    publisher: "Amazon Web Services"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "The system-wide cryptographic policies on AL2023 now supports post-quantum cryptography (PQC) via a new PQ subpolicy."
---

The 2023.12.20261021 package snapshot pairs OpenSSL 3.5.8 with OpenSSH 9.9p1.

## Official statements

- [Enable Post-Quantum Cryptography &#40;PQC&#41; on AL2023 - Amazon Linux 2023](<https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html>) · read 2026-12-03
