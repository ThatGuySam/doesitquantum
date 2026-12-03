---
schema_version: 1
id: "gcp-storage"
name: "Cloud Storage public API TLS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Google Cloud"
parent: "gcp"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: ""
  sources:
    - url: "https://docs.cloud.google.com/swift/post-quantum-cryptography"
      title: "Post-quantum cryptography (PQC) support | Swift | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "Because Google Cloud endpoints support this group, the handshake selects it"
    - url: "https://storage.googleapis.com/"
      title: "observed handshake"
      published: "2026-12-03"
      accessed: "2026-12-03"
      quote: "Negotiated TLS1.3 group: X25519MLKEM768"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The sampled peer authenticated classically. Other signing algorithms were not established."
  sources:
    - url: "https://storage.googleapis.com/"
      title: "observed handshake"
      published: "2026-12-03"
      accessed: "2026-12-03"
      quote: "Signature type: ecdsa_secp256r1_sha256"
summary: "Offer the hybrid group to storage.googleapis.com and verify the session for your client."
last_verified: "2026-12-03"
confidence: "observed"
responsibility: "provider-managed"
check:
  - kind: "tls"
    host: "storage.googleapis.com"
    port: 443
docs_url: "https://docs.cloud.google.com/swift/post-quantum-cryptography"
docs_title: "Post-quantum cryptography (PQC) support | Swift | Google Cloud Documentation"
how_to_check: "Offer the hybrid group to storage.googleapis.com and verify the session for your client."
statements:
  - url: "https://docs.cloud.google.com/swift/post-quantum-cryptography"
    title: "Post-quantum cryptography (PQC) support | Swift | Google Cloud Documentation"
    publisher: "Google Cloud"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Because Google Cloud endpoints support this group, the handshake selects it, helping secure data in transit against retrospective decryption attacks."
---

Offer the hybrid group to storage.googleapis.com and verify the session for your client.

## Official statements

- [Post-quantum cryptography &#40;PQC&#41; support &#124; Swift &#124; Google Cloud Documentation](<https://docs.cloud.google.com/swift/post-quantum-cryptography>) · read 2026-12-03
