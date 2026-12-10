---
schema_version: 3
description: Azure Key Vault can store and manage certificates and their keys.
description_source: https://learn.microsoft.com/en-us/azure/key-vault/certificates/about-certificates
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "azure-cert"
name: "Key Vault certificate creation"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Microsoft Azure"
parent: "azure"
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This entry covers only the named cryptographic operation."
  sources:
    - url: "https://learn.microsoft.com/en-us/azure/key-vault/certificates/about-certificates"
      title: "About Azure Key Vault certificates | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "Supported key types are RSA, RSA-HSM, EC, EC-HSM, and oct."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RSA / EC"
  note: ""
  sources:
    - url: "https://learn.microsoft.com/en-us/azure/key-vault/certificates/about-certificates"
      title: "About Azure Key Vault certificates | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "Supported key types are RSA, RSA-HSM, EC, EC-HSM, and oct."
summary: "Use a documented certificate key type and check the issuing CA separately."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://learn.microsoft.com/en-us/azure/key-vault/certificates/about-certificates"
docs_title: "About Azure Key Vault certificates | Microsoft Learn"
how_to_check: "Use a documented certificate key type and check the issuing CA separately."
statements:
  - url: "https://learn.microsoft.com/en-us/azure/key-vault/certificates/about-certificates"
    title: "About Azure Key Vault certificates"
    publisher: "Microsoft Azure"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Exportable keys are allowed only with RSA and EC."
headline_scope: certificate-signing
scope_sources:
  - url: https://learn.microsoft.com/en-us/azure/key-vault/certificates/about-certificates
    title: About Azure Key Vault certificates | Microsoft Learn
    published: null
    accessed: '2026-12-03'
    quote: Supported key types are RSA, RSA-HSM, EC, EC-HSM, and oct.
    id: key-exchange-1
  - url: https://learn.microsoft.com/en-us/azure/key-vault/certificates/about-certificates
    title: About Azure Key Vault certificates | Microsoft Learn
    published: null
    accessed: '2026-12-03'
    quote: Supported key types are RSA, RSA-HSM, EC, EC-HSM, and oct.
    id: signatures-1
scopes:
  - id: certificate-signing
    label: Key Vault certificate key operations
    operation: certificate-signing
    plane: data
    applies_when: Use a documented certificate key type and check the issuing CA separately.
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
        status: not-pq
        note: Use a documented certificate key type and check the issuing CA separately.
        basis: primary
        since_version: null
        algorithm: RSA / EC
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Use a documented certificate key type and check the issuing CA separately.

## Official statements

- [About Azure Key Vault certificates](<https://learn.microsoft.com/en-us/azure/key-vault/certificates/about-certificates>) · read 2026-12-03
