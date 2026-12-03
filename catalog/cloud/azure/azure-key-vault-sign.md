---
schema_version: 1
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
last_verified: "2026-12-03"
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
---

Check the Key Vault and Managed HSM algorithm tables before selecting a signing service.

## Official statements

- [Key types, algorithms, and operations - Azure Key Vault Managed HSM](<https://learn.microsoft.com/en-us/azure/key-vault/managed-hsm/about-keys-details>) · read 2026-12-03
- [CryptographyClient Class &#40;Azure.Security.KeyVault.Keys.Cryptography&#41; - Azure for .NET Developers](<https://learn.microsoft.com/en-us/dotnet/api/azure.security.keyvault.keys.cryptography.cryptographyclient?view=azure-dotnet>) · read 2026-12-03
