---
schema_version: 1
id: "akamai-edge"
name: "Akamai client to edge"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Akamai"
parent: "akamai"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "PQC Client to Edge"
  algorithm: "Hybrid ML-KEM"
  note: ""
  sources:
    - url: "https://techdocs.akamai.com/property-mgr/docs/pqc-client-to-edge"
      title: "Post Quantum Cryptography (PQC) Client to Edge"
      published: null
      accessed: "2026-12-03"
      quote: "enabled by default for all Enhanced TLS and Standard TLS hostnames."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Enable TLS 1.3 on the certificate deployment and keep the PQC Client to Edge behavior enabled."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "provider-managed"
how_to_check: "Verify TLS 1.3 is enabled in your certificate deployment and the client-to-edge behavior is on."
docs_url: "https://techdocs.akamai.com/property-mgr/docs/pqc-client-to-edge"
docs_title: "Post Quantum Cryptography (PQC) Client to Edge"
effective: "PQC Client to Edge"
statements:
  - url: "https://techdocs.akamai.com/property-mgr/docs/pqc-client-to-edge"
    title: "Post Quantum Cryptography (PQC) Client to Edge"
    publisher: "Akamai"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Post Quantum Cryptography (PQC) Client to Edge is enabled by default for all Enhanced TLS and Standard TLS hostnames."
---

Enable TLS 1.3 on the certificate deployment and keep the PQC Client to Edge behavior enabled.

## Official statements

- [Post Quantum Cryptography &#40;PQC&#41; Client to Edge](<https://techdocs.akamai.com/property-mgr/docs/pqc-client-to-edge>) · read 2026-12-03
