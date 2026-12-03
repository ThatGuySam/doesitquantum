---
schema_version: 1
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
last_verified: "2026-12-03"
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
---

Use a documented certificate key type and check the issuing CA separately.

## Official statements

- [About Azure Key Vault certificates](<https://learn.microsoft.com/en-us/azure/key-vault/certificates/about-certificates>) · read 2026-12-03
