---
schema_version: 1
id: "gcp"
name: "Google Cloud"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Google Cloud"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Google publishes a migration target."
  sources:
    - url: "https://cloud.google.com/security/resources/post-quantum-cryptography"
      title: "Post-quantum cryptography (PQC) | Google Cloud"
      published: null
      accessed: "2026-12-03"
      quote: "migrate Google Cloud to post-quantum cryptography by 2029"
    - url: "https://publicpolicy.google/security/pqc/"
      title: "PQC | Google Public Policy"
      published: null
      accessed: "2026-12-03"
      quote: "We’ve set a 2029 target to complete our post-quantum migration."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "CA Service has a narrower signing list than Cloud KMS."
  sources:
    - url: "https://docs.cloud.google.com/certificate-authority-service/docs/choosing-key-algorithm"
      title: "Configure a CA signing key | Certificate Authority Service | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "two families of algorithms for asymmetric signing operations suitable for CAs: RSA and ECDSA."
summary: "Google Cloud is not fully post-quantum because the load-balancer rollout covers frontends and CA Service still lists RSA and ECDSA."
last_verified: "2026-12-03"
confidence: "primary"
---

Google Cloud is not fully post-quantum because the load-balancer rollout covers frontends and CA Service still lists RSA and ECDSA.
