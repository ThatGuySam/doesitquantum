---
schema_version: 3
description: Azure Key Vault and Managed HSM manage keys and provide key wrapping.
description_source: https://learn.microsoft.com/en-us/azure/key-vault/keys/about-keys-details
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "azure-key-vault-kem"
name: "Key Vault and Managed HSM key wrapping"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Microsoft Azure"
parent: "azure"
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: "RSA-OAEP / RSA-OAEP-256"
  note: ""
  sources:
    - url: "https://learn.microsoft.com/en-us/azure/key-vault/keys/about-keys-details"
      title: "Key types, algorithms, and operations - Azure Key Vault | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "RSA 2K, 3K, 4K RSA-OAEP-256"
    - url: "https://learn.microsoft.com/en-us/azure/key-vault/managed-hsm/about-keys-details"
      title: "Key types, algorithms, and operations - Azure Key Vault Managed HSM | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "Managed HSM supports RSA, Elliptic Curve, and symmetric (AES) keys."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This entry covers only the named cryptographic operation."
  sources:
    - url: "https://learn.microsoft.com/en-us/azure/key-vault/keys/about-keys-details"
      title: "Key types, algorithms, and operations - Azure Key Vault | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "Encrypt/Decrypt (Wrap/Unwrap)"
summary: "Use the service key-type table when evaluating public-key wrapping or a KEM."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://learn.microsoft.com/en-us/azure/key-vault/keys/about-keys-details"
docs_title: "Key types, algorithms, and operations - Azure Key Vault | Microsoft Learn"
how_to_check: "Use the service key-type table when evaluating public-key wrapping or a KEM."
statements:
  - url: "https://learn.microsoft.com/en-us/azure/key-vault/managed-hsm/about-keys-details"
    title: "Key types, algorithms, and operations - Azure Key Vault Managed HSM"
    publisher: "Microsoft Azure"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Managed HSM supports RSA, Elliptic Curve, and symmetric (AES) keys."
headline_scope: key-wrapping
scope_sources:
  - url: https://learn.microsoft.com/en-us/azure/key-vault/keys/about-keys-details
    title: Key types, algorithms, and operations - Azure Key Vault | Microsoft Learn
    published: null
    accessed: '2026-12-03'
    quote: RSA 2K, 3K, 4K RSA-OAEP-256
    id: key-exchange-1
  - url: https://learn.microsoft.com/en-us/azure/key-vault/managed-hsm/about-keys-details
    title: Key types, algorithms, and operations - Azure Key Vault Managed HSM | Microsoft Learn
    published: null
    accessed: '2026-12-03'
    quote: Managed HSM supports RSA, Elliptic Curve, and symmetric (AES) keys.
    id: key-exchange-2
  - url: https://learn.microsoft.com/en-us/azure/key-vault/keys/about-keys-details
    title: Key types, algorithms, and operations - Azure Key Vault | Microsoft Learn
    published: null
    accessed: '2026-12-03'
    quote: Encrypt/Decrypt (Wrap/Unwrap)
    id: signatures-1
scopes:
  - id: key-wrapping
    label: Managed public-key wrapping
    operation: key-wrapping
    plane: data
    applies_when: Use the service key-type table when evaluating public-key wrapping or a KEM.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
    claims:
      - role: server
        capability: key_exchange
        status: not-pq
        note: Use the service key-type table when evaluating public-key wrapping or a KEM.
        basis: primary
        since_version: null
        algorithm: RSA-OAEP / RSA-OAEP-256
        source_refs:
          - key-exchange-1
          - key-exchange-2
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

Use the service key-type table when evaluating public-key wrapping or a KEM.

## Official statements

- [Key types, algorithms, and operations - Azure Key Vault Managed HSM](<https://learn.microsoft.com/en-us/azure/key-vault/managed-hsm/about-keys-details>) · read 2026-12-03
