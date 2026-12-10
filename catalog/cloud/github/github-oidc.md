---
schema_version: 3
description: GitHub Actions issues identity tokens so workflows can authenticate to cloud services.
description_source: https://docs.github.com/en/actions/reference/security/oidc
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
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
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
docs_url: "https://docs.github.com/en/actions/reference/security/oidc"
docs_title: "OpenID Connect reference - GitHub Docs"
how_to_check: "Configure the relying party to validate RS256 and track issuer metadata for new signing algorithms."
headline_scope: token-signing
scope_sources:
  - url: https://docs.github.com/en/actions/reference/security/oidc
    title: OpenID Connect reference - GitHub Docs
    published: null
    accessed: '2026-12-03'
    quote: This is a JSON Web Token (JWT).
    id: key-exchange-1
  - url: https://token.actions.githubusercontent.com/.well-known/openid-configuration
    title: GitHub Actions OpenID Provider Configuration
    published: null
    accessed: '2026-12-03'
    quote: '"id_token_signing_alg_values_supported": [ "RS256" ]'
    id: signatures-1
scopes:
  - id: token-signing
    label: Actions OIDC token issuance
    operation: token-signing
    plane: data
    applies_when: Configure the relying party to validate RS256 and track issuer metadata for new signing algorithms.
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
        note: Configure the relying party to validate RS256 and track issuer metadata for new signing algorithms.
        basis: primary
        since_version: null
        algorithm: RS256
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Configure the relying party to validate RS256 and track issuer metadata for new signing algorithms.
