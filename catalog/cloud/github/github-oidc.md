---
schema_version: 1
id: "github-oidc"
name: "GitHub Actions OIDC ID token"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "GitHub"
parent: "github"
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This entry covers only the named cryptographic operation."
  sources:
    - url: "https://docs.github.com/en/actions/reference/security/oidc"
      title: "OpenID Connect reference - GitHub Docs"
      published: null
      accessed: "2026-12-03"
      quote: "This is a JSON Web Token (JWT)."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RS256"
  note: ""
  sources:
    - url: "https://token.actions.githubusercontent.com/.well-known/openid-configuration"
      title: "GitHub Actions OpenID Provider Configuration"
      published: null
      accessed: "2026-12-03"
      quote: "\"id_token_signing_alg_values_supported\": [ \"RS256\" ]"
summary: "Configure the relying party to validate RS256 and track issuer metadata for new signing algorithms."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "provider-managed"
docs_url: "https://docs.github.com/en/actions/reference/security/oidc"
docs_title: "OpenID Connect reference - GitHub Docs"
how_to_check: "Configure the relying party to validate RS256 and track issuer metadata for new signing algorithms."
---

Configure the relying party to validate RS256 and track issuer metadata for new signing algorithms.
