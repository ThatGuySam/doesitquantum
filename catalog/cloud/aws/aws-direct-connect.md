---
schema_version: 1
id: "aws-direct-connect"
name: "Direct Connect data link"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "AWS scopes the launch to API endpoints."
  sources:
    - url: "https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/"
      title: "Support for Post-Quantum Confidentiality | AWS"
      published: null
      accessed: "2026-12-03"
      quote: "Hybrid PQ key exchange launched in API endpoints"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Check the circuit encryption separately from the Direct Connect management API."
last_verified: "2026-12-03"
confidence: "unverified"
---

Check the circuit encryption separately from the Direct Connect management API.
