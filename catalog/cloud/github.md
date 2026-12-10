---
schema_version: 3
description: GitHub hosts Git repositories and tools for collaborating on software.
description_source: https://blog.github.com/changelog/2026-09-22-security-improvements-for-ssh/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "github"
name: "GitHub"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "GitHub"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "GitHub publishes an SSH-specific rollout."
  sources:
    - url: "https://blog.github.com/changelog/2026-09-22-security-improvements-for-ssh/"
      title: "Security improvements for SSH - GitHub Changelog"
      published: null
      accessed: "2026-12-03"
      quote: "post-quantum key exchange method mlkem768x25519-sha256 for SSH sessions"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Actions OIDC advertises classical signing."
  sources:
    - url: "https://token.actions.githubusercontent.com/.well-known/openid-configuration"
      title: "GitHub Actions OpenID Provider Configuration"
      published: null
      accessed: "2026-12-03"
      quote: "\"RS256\""
summary: "No. GitHub SSH supports hybrid key exchange and Actions OIDC still advertises RS256."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "github.blog"
  - "blog.github.com"
statements:
  - url: "https://blog.github.com/changelog/2026-09-22-security-improvements-for-ssh/"
    title: "Security improvements for SSH"
    publisher: "GitHub"
    published: "2026-09-22"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "We’re additionally supporting the post-quantum key exchange method mlkem768x25519-sha256 for SSH sessions on github.com and GitHub Enterprise Cloud with Data Residency, except for the U.S. region."
  - url: "https://blog.github.com/engineering/platform-security/post-quantum-security-for-ssh-access-on-github/"
    title: "Post-quantum security for SSH access on GitHub"
    publisher: "GitHub"
    published: "2025-09-15"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "We’ll enable the new algorithm on September 17, 2025 for GitHub.com and GitHub Enterprise Cloud with data residency (with the exception of the US region)."
    target_date: "2025-09-17"
headline_scope: provider-portfolio
scopes:
  - id: provider-portfolio
    label: GitHub product portfolio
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
  - id: trace-2
    label: GitHub SSH access
    operation: ssh
    plane: data
    applies_when: SSH sessions on github.com and supported Enterprise Cloud with Data Residency regions.
    roles:
      - server
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: supplier-1
        role: server
        capability: key_exchange
        group: transport
        target: cloud/github-ssh
        version_constraint: The GitHub SSH endpoint and client configuration
        applies_when: SSH sessions on github.com and supported Enterprise Cloud with Data Residency regions.
        feature: GitHub SSH access
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
  - id: trace-3
    label: GitHub Actions OIDC token signing
    operation: oidc
    plane: data
    applies_when: JWTs signed by the GitHub Actions OIDC issuer.
    roles:
      - server
    role_coverage: partial
    role_source_refs:
      - trace-provider-2
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: supplier-1
        role: server
        capability: signatures
        group: transport
        target: cloud/github-oidc
        version_constraint: GitHub Actions OIDC issuer signing policy
        applies_when: JWTs signed by the GitHub Actions OIDC issuer.
        feature: GitHub Actions OIDC token signing
        source_refs:
          - trace-provider-2
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: docker-images/github-codespaces-universal
    constraint: mcr.microsoft.com/devcontainers/universal:linux
    usage: possible
    phase: both
    source: https://docs.github.com/en/codespaces/setting-up-your-project-for-codespaces/adding-a-dev-container-configuration/introduction-to-dev-containers
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://blog.github.com/changelog/2026-09-22-security-improvements-for-ssh/
    title: GitHub SSH access
    published: null
    accessed: 2026-12-10
    quote: mlkem768x25519-sha256 for SSH sessions on github.com
  - id: trace-provider-2
    url: https://token.actions.githubusercontent.com/.well-known/openid-configuration
    title: GitHub Actions OIDC token signing
    published: null
    accessed: 2026-12-10
    quote: RS256
---

No. GitHub SSH supports hybrid key exchange and Actions OIDC still advertises RS256.

## Default images

- Codespaces default dev container default image [`mcr.microsoft.com/devcontainers/universal:linux`](https://doesitquantum.com/docker-images/github-codespaces-universal/). Codespaces selects its Universal image when the repository has no dev-container configuration.

## Official statements

- [Security improvements for SSH](<https://blog.github.com/changelog/2026-09-22-security-improvements-for-ssh/>) · 2026-09-22
- [Post-quantum security for SSH access on GitHub](<https://blog.github.com/engineering/platform-security/post-quantum-security-for-ssh-access-on-github/>) · 2025-09-15 · Target 2025-09-17
