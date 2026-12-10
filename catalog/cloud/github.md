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
dependencies:
  - target: docker-images/github-codespaces-universal
    constraint: mcr.microsoft.com/devcontainers/universal:linux
    usage: possible
    phase: both
    source: https://docs.github.com/en/codespaces/setting-up-your-project-for-codespaces/adding-a-dev-container-configuration/introduction-to-dev-containers
    basis: declared
---

No. GitHub SSH supports hybrid key exchange and Actions OIDC still advertises RS256.

## Default images

- Codespaces default dev container default image [`mcr.microsoft.com/devcontainers/universal:linux`](https://doesitquantum.com/docker-images/github-codespaces-universal/). Codespaces selects its Universal image when the repository has no dev-container configuration.

## Official statements

- [Security improvements for SSH](<https://blog.github.com/changelog/2026-09-22-security-improvements-for-ssh/>) · 2026-09-22
- [Post-quantum security for SSH access on GitHub](<https://blog.github.com/engineering/platform-security/post-quantum-security-for-ssh-access-on-github/>) · 2025-09-15 · Target 2025-09-17
