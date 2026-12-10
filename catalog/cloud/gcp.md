---
schema_version: 3
description: Google Cloud provides cloud infrastructure and managed application services.
description_source: https://cloud.google.com/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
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
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "developers.google.com"
  - "cloud.google.com"
statements:
  - url: "https://developers.google.com/public-key-infrastructure/updates/december2026-issuing-ca-defaults"
    title: "Google Trust Services December 2026 issuing CA update"
    publisher: "Google"
    published: "2026-12-03"
    accessed: "2026-12-08"
    kind: "roadmap"
    quote: "We plan to make an MTC test endpoint available in January 2027"
  - url: "https://cloud.google.com/blog/products/identity-security/pqc-in-plaintext-google-clouds-post-quantum-cryptography-roadmap"
    title: "PQC in Plaintext: Google Cloud’s post-quantum cryptography roadmap | Google Cloud Blog"
    publisher: "Google Cloud"
    published: "2026-08-11"
    accessed: "2026-12-03"
    kind: "roadmap"
    quote: "We plan to achieve full PQC readiness by 2029, when our efforts converge."
    target_date: "2029"
headline_scope: provider-portfolio
scopes:
  - id: provider-portfolio
    label: Google Cloud product portfolio
    operation: provider-portfolio
    plane: data
    applies_when: The provider’s cataloged products have individually assessed operations.
    roles: []
    role_coverage: unreviewed
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Google Cloud is not fully post-quantum because the load-balancer rollout covers frontends and CA Service still lists RSA and ECDSA.

## Official statements

- [Google Trust Services December 2026 issuing CA update](<https://developers.google.com/public-key-infrastructure/updates/december2026-issuing-ca-defaults>) · 2026-12-03
- [PQC in Plaintext: Google Cloud’s post-quantum cryptography roadmap &#124; Google Cloud Blog](<https://cloud.google.com/blog/products/identity-security/pqc-in-plaintext-google-clouds-post-quantum-cryptography-roadmap>) · 2026-08-11 · Target 2029
