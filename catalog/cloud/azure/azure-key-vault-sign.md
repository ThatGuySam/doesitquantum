---
schema_version: 3
description: Azure Key Vault and Managed HSM manage keys and perform digital signatures.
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
id: "azure-key-vault-sign"
name: "Key Vault and Managed HSM asymmetric signing"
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
    - url: "https://learn.microsoft.com/en-us/azure/key-vault/keys/about-keys-details"
      title: "Key types, algorithms, and operations - Azure Key Vault | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "Sign/Verify"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RSA / ECDSA"
  note: ""
  sources:
    - url: "https://learn.microsoft.com/en-us/azure/key-vault/managed-hsm/about-keys-details"
      title: "Key types, algorithms, and operations - Azure Key Vault Managed HSM | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "Managed HSM supports RSA, Elliptic Curve, and symmetric (AES) keys."
    - url: "https://learn.microsoft.com/en-us/azure/key-vault/keys/about-keys-details"
      title: "Key types, algorithms, and operations - Azure Key Vault | Microsoft Learn"
      published: null
      accessed: "2026-12-03"
      quote: "Sign/Verify EC-P256, EC-P256K, EC-P384, EC-P521 NA ES256 ES256K ES384 ES512"
summary: "Check the Key Vault and Managed HSM algorithm tables before selecting a signing service."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://learn.microsoft.com/en-us/azure/key-vault/keys/about-keys-details"
docs_title: "Key types, algorithms, and operations - Azure Key Vault | Microsoft Learn"
how_to_check: "Check the Key Vault and Managed HSM algorithm tables before selecting a signing service."
statements:
  - url: "https://learn.microsoft.com/en-us/azure/key-vault/managed-hsm/about-keys-details"
    title: "Key types, algorithms, and operations - Azure Key Vault Managed HSM"
    publisher: "Microsoft Azure"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Managed HSM supports RSA, Elliptic Curve, and symmetric (AES) keys."
  - url: "https://learn.microsoft.com/en-us/dotnet/api/azure.security.keyvault.keys.cryptography.cryptographyclient?view=azure-dotnet"
    title: "CryptographyClient Class (Azure.Security.KeyVault.Keys.Cryptography) - Azure for .NET Developers"
    publisher: "Microsoft Azure"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Signs a message using a post-quantum ML-DSA (AKP) key."
headline_scope: signing
scope_sources:
  - url: https://learn.microsoft.com/en-us/azure/key-vault/keys/about-keys-details
    title: Key types, algorithms, and operations - Azure Key Vault | Microsoft Learn
    published: null
    accessed: '2026-12-03'
    quote: Sign/Verify
    id: key-exchange-1
  - url: https://learn.microsoft.com/en-us/azure/key-vault/managed-hsm/about-keys-details
    title: Key types, algorithms, and operations - Azure Key Vault Managed HSM | Microsoft Learn
    published: null
    accessed: '2026-12-03'
    quote: Managed HSM supports RSA, Elliptic Curve, and symmetric (AES) keys.
    id: signatures-1
  - url: https://learn.microsoft.com/en-us/azure/key-vault/keys/about-keys-details
    title: Key types, algorithms, and operations - Azure Key Vault | Microsoft Learn
    published: null
    accessed: '2026-12-03'
    quote: Sign/Verify EC-P256, EC-P256K, EC-P384, EC-P521 NA ES256 ES256K ES384 ES512
    id: signatures-2
scopes:
  - id: signing
    label: Key Vault and Managed HSM signing
    operation: signing
    plane: data
    applies_when: Check the Key Vault and Managed HSM algorithm tables before selecting a signing service.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - signatures-2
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
        note: Check the Key Vault and Managed HSM algorithm tables before selecting a signing service.
        basis: primary
        since_version: null
        algorithm: RSA / ECDSA
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check the Key Vault and Managed HSM algorithm tables before selecting a signing service.

## Official statements

- [Key types, algorithms, and operations - Azure Key Vault Managed HSM](<https://learn.microsoft.com/en-us/azure/key-vault/managed-hsm/about-keys-details>) · read 2026-12-03
- [CryptographyClient Class &#40;Azure.Security.KeyVault.Keys.Cryptography&#41; - Azure for .NET Developers](<https://learn.microsoft.com/en-us/dotnet/api/azure.security.keyvault.keys.cryptography.cryptographyclient?view=azure-dotnet>) · read 2026-12-03
