---
schema_version: 3
description: Cloud KMS stores keys and signs data on behalf of applications.
description_source: https://docs.cloud.google.com/kms/docs/release-notes
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "gcp-kms-sign"
name: "Cloud KMS application signing"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Google Cloud"
parent: "gcp"
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This entry covers only the named cryptographic operation."
  sources:
    - url: "https://docs.cloud.google.com/kms/docs/release-notes"
      title: "Cloud KMS release notes | Cloud Key Management Service | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "PQC) signing algorithms in General Availability"
signatures:
  status: pq-opt-in
  requires: [api-call]
  since_version: GA 2026-07-16
  algorithm: ML-DSA-44/65/87 or SLH-DSA-SHA2-128s
  note: ""
  sources:
    - url: "https://raw.githubusercontent.com/googleapis/googleapis/c103646a1383cfaedcf3c4c8aa6a33f6c5b27bf5/google/cloud/kms/v1/resources.proto"
      title: "Cloud KMS v1 signing algorithm identifiers"
      published: null
      accessed: "2026-12-28"
      quote: "PQ_SIGN_ML_DSA_87 = 69;"
    - url: "https://raw.githubusercontent.com/googleapis/googleapis/c103646a1383cfaedcf3c4c8aa6a33f6c5b27bf5/google/cloud/kms/v1/resources.proto"
      title: "Cloud KMS v1 SLH-DSA signing identifier"
      published: null
      accessed: "2026-12-28"
      quote: "PQ_SIGN_SLH_DSA_SHA2_128S = 57;"
    - url: "https://raw.githubusercontent.com/googleapis/googleapis/c103646a1383cfaedcf3c4c8aa6a33f6c5b27bf5/google/cloud/kms/v1/service.proto"
      title: "Cloud KMS v1 signing operation"
      published: null
      accessed: "2026-12-28"
      quote: "rpc AsymmetricSign(AsymmetricSignRequest) returns (AsymmetricSignResponse)"
summary: "Create a PQ signing key and update consumers to verify the chosen algorithm."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://docs.cloud.google.com/kms/docs/release-notes"
docs_title: "Cloud KMS release notes | Cloud Key Management Service | Google Cloud Documentation"
how_to_check: "Create a PQ signing key and update consumers to verify the chosen algorithm."
statements:
  - url: "https://docs.cloud.google.com/kms/docs/release-notes"
    title: "Cloud KMS release notes | Cloud Key Management Service | Google Cloud Documentation"
    publisher: "Google Cloud"
    published: "2026-07-16"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "Cloud KMS supports the following post-quantum computing (PQC) signing algorithms in General Availability:"
  - url: "https://docs.cloud.google.com/kms/docs/digital-signatures"
    title: "Digital signatures | Cloud Key Management Service | Google Cloud Documentation"
    publisher: "Google Cloud"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Due to the lack of a standard for hybridization of post-quantum and classical digital signatures, only the standalone implementations are supported."
headline_scope: signing
scope_sources:
  - url: https://docs.cloud.google.com/kms/docs/release-notes
    title: Cloud KMS release notes | Cloud Key Management Service | Google Cloud Documentation
    published: null
    accessed: 2026-12-03
    quote: PQC) signing algorithms in General Availability
    id: key-exchange-1
  - url: "https://raw.githubusercontent.com/googleapis/googleapis/c103646a1383cfaedcf3c4c8aa6a33f6c5b27bf5/google/cloud/kms/v1/resources.proto"
    title: "Cloud KMS v1 signing algorithm identifiers"
    published: null
    accessed: "2026-12-28"
    quote: "PQ_SIGN_ML_DSA_87 = 69;"
    id: signatures-1
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/googleapis/googleapis/c103646a1383cfaedcf3c4c8aa6a33f6c5b27bf5/google/cloud/kms/v1/resources.proto"
    title: "Cloud KMS v1 SLH-DSA signing identifier"
    published: null
    accessed: "2026-12-28"
    quote: "PQ_SIGN_SLH_DSA_SHA2_128S = 57;"
  - id: "signatures-setup-2"
    url: "https://raw.githubusercontent.com/googleapis/googleapis/c103646a1383cfaedcf3c4c8aa6a33f6c5b27bf5/google/cloud/kms/v1/service.proto"
    title: "Cloud KMS v1 signing operation"
    published: null
    accessed: "2026-12-28"
    quote: "rpc AsymmetricSign(AsymmetricSignRequest) returns (AsymmetricSignResponse)"
scopes:
  - id: signing
    label: Cloud KMS server signing
    operation: signing
    plane: data
    applies_when: Create a PQ signing key and update consumers to verify the chosen algorithm.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: server
        capability: key_exchange
        status: not-applicable
        note: This entry covers only the named cryptographic operation.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: server
        capability: signatures
        status: pq-opt-in
        note: Create a PQ signing key and update consumers to verify the chosen algorithm.
        basis: primary
        since_version: GA 2026-07-16
        algorithm: ML-DSA-44/65/87 or SLH-DSA-SHA2-128s
        source_refs:
          - signatures-1
          - signatures-setup
          - signatures-setup-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Create a PQ signing key and update consumers to verify the chosen algorithm.

## Official statements

- [Cloud KMS release notes &#124; Cloud Key Management Service &#124; Google Cloud Documentation](<https://docs.cloud.google.com/kms/docs/release-notes>) · 2026-07-16
- [Digital signatures &#124; Cloud Key Management Service &#124; Google Cloud Documentation](<https://docs.cloud.google.com/kms/docs/digital-signatures>) · read 2026-12-03
