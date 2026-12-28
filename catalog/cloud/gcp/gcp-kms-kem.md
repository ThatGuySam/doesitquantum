---
schema_version: 3
description: Cloud KMS manages keys for applications that establish shared secrets.
description_source: https://docs.cloud.google.com/kms/docs/key-encapsulation-mechanisms
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "gcp-kms-kem"
name: "Cloud KMS key encapsulation"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Google Cloud"
parent: "gcp"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "2025-09-23 (preview)"
  algorithm: "ML-KEM-768/1024 or X-Wing"
  note: ""
  sources:
    - url: "https://docs.cloud.google.com/kms/docs/key-encapsulation-mechanisms"
      title: "Key encapsulation mechanisms | Cloud Key Management Service | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "Cloud Key Management Service supports ML-KEM-768 and ML-KEM-1024"
    - url: "https://raw.githubusercontent.com/googleapis/googleapis/c103646a1383cfaedcf3c4c8aa6a33f6c5b27bf5/google/cloud/kms/v1/service.proto"
      title: "Cloud KMS v1 decapsulation operation"
      published: null
      accessed: "2026-12-28"
      quote: "rpc Decapsulate(DecapsulateRequest) returns (DecapsulateResponse)"
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: This entry covers only the named cryptographic operation.
  sources:
    - url: https://docs.cloud.google.com/kms/docs/key-encapsulation-mechanisms
      title: Key encapsulation mechanisms | Cloud Key Management Service | Google Cloud Documentation
      published: null
      accessed: 2026-12-09
      quote: Decapsulating a shared secret using the private key for a KEM key
summary: "Create a KEM key, encapsulate locally with its public key and ask Cloud KMS to decapsulate."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://docs.cloud.google.com/kms/docs/key-encapsulation-mechanisms"
docs_title: "Key encapsulation mechanisms | Cloud Key Management Service | Google Cloud Documentation"
how_to_check: "Create a KEM key, encapsulate locally with its public key and ask Cloud KMS to decapsulate."
effective: "2025-09-23 (preview)"
statements:
  - url: "https://docs.cloud.google.com/kms/docs/key-encapsulation-mechanisms"
    title: "Key encapsulation mechanisms | Cloud Key Management Service | Google Cloud Documentation"
    publisher: "Google Cloud"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Cloud Key Management Service supports ML-KEM-768 and ML-KEM-1024, which were standardized by NIST in FIPS-203, and X-Wing, a hybrid KEM that combines ML-KEM-768 with X25519."
headline_scope: kem
scope_sources:
  - url: https://docs.cloud.google.com/kms/docs/key-encapsulation-mechanisms
    title: Key encapsulation mechanisms | Cloud Key Management Service | Google Cloud Documentation
    published: null
    accessed: 2026-12-03
    quote: Cloud Key Management Service supports ML-KEM-768 and ML-KEM-1024
    id: key-exchange-1
  - url: https://docs.cloud.google.com/kms/docs/key-encapsulation-mechanisms
    title: Key encapsulation mechanisms | Cloud Key Management Service | Google Cloud Documentation
    published: null
    accessed: 2026-12-09
    quote: Decapsulating a shared secret using the private key for a KEM key
    id: signatures-1
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/googleapis/googleapis/c103646a1383cfaedcf3c4c8aa6a33f6c5b27bf5/google/cloud/kms/v1/service.proto"
    title: "Cloud KMS v1 decapsulation operation"
    published: null
    accessed: "2026-12-28"
    quote: "rpc Decapsulate(DecapsulateRequest) returns (DecapsulateResponse)"
scopes:
  - id: kem
    label: Cloud KMS server decapsulation
    operation: kem
    plane: data
    applies_when: Cloud KMS decapsulates with the selected ML-KEM private key. The caller encapsulates locally against the public key.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: Cloud KMS decapsulates with the selected ML-KEM private key. The caller encapsulates locally against the public key.
        basis: primary
        since_version: 2025-09-23 (preview)
        algorithm: ML-KEM-768/1024 or X-Wing
        source_refs:
          - key-exchange-1
          - key-exchange-setup
      - role: server
        capability: signatures
        status: not-applicable
        note: This entry covers only the named cryptographic operation.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Create a KEM key, encapsulate locally with its public key and ask Cloud KMS to decapsulate.

## Official statements

- [Key encapsulation mechanisms &#124; Cloud Key Management Service &#124; Google Cloud Documentation](<https://docs.cloud.google.com/kms/docs/key-encapsulation-mechanisms>) · read 2026-12-03
