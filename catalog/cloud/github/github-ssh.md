---
schema_version: 3
description: GitHub accepts SSH connections for authenticated Git operations.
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
id: "github-ssh"
name: "GitHub SSH transport and host keys"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "GitHub"
parent: "github"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "mlkem768x25519-sha256"
  note: "The recorded effective date is October 14, 2026. The client must prefer the hybrid algorithm."
  sources:
    - url: "https://blog.github.com/changelog/2026-09-22-security-improvements-for-ssh/"
      title: "Security improvements for SSH - GitHub Changelog"
      published: null
      accessed: "2026-12-03"
      quote: "SSH clients will automatically use the new algorithm by default if configured to prefer it."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "Ed25519 / ECDSA / RSA"
  note: ""
  sources:
    - url: "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/githubs-ssh-key-fingerprints"
      title: "GitHub's SSH key fingerprints - GitHub Docs"
      published: null
      accessed: "2026-12-03"
      quote: "These are GitHub's public key fingerprints:"
    - url: "https://api.github.com/meta"
      title: "GitHub public metadata"
      published: null
      accessed: "2026-12-03"
      quote: "\"SHA256_ED25519\""
summary: "Use a client that prefers hybrid key exchange and verify GitHub’s published classical host keys."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
docs_url: "https://blog.github.com/changelog/2026-09-22-security-improvements-for-ssh/"
docs_title: "Security improvements for SSH - GitHub Changelog"
how_to_check: "Use a client that prefers hybrid key exchange and verify GitHub’s published classical host keys."
effective: "2026-10-14"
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
headline_scope: ssh
scope_sources:
  - url: https://blog.github.com/changelog/2026-09-22-security-improvements-for-ssh/
    title: Security improvements for SSH - GitHub Changelog
    published: null
    accessed: '2026-12-03'
    quote: SSH clients will automatically use the new algorithm by default if configured to prefer it.
    id: key-exchange-1
  - url: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/githubs-ssh-key-fingerprints
    title: GitHub's SSH key fingerprints - GitHub Docs
    published: null
    accessed: '2026-12-03'
    quote: 'These are GitHub''s public key fingerprints:'
    id: signatures-1
  - url: https://api.github.com/meta
    title: GitHub public metadata
    published: null
    accessed: '2026-12-03'
    quote: '"SHA256_ED25519"'
    id: signatures-2
scopes:
  - id: ssh
    label: GitHub Git SSH endpoint
    operation: ssh
    plane: data
    applies_when: Use a client that prefers hybrid key exchange and verify GitHub’s published classical host keys.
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
        status: pq-default
        note: Use a client that prefers hybrid key exchange and verify GitHub’s published classical host keys.
        basis: primary
        since_version: '2026-10-14'
        algorithm: mlkem768x25519-sha256
        source_refs:
          - key-exchange-1
      - role: server
        capability: signatures
        status: not-pq
        note: Use a client that prefers hybrid key exchange and verify GitHub’s published classical host keys.
        basis: primary
        since_version: null
        algorithm: Ed25519 / ECDSA / RSA
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Use a client that prefers hybrid key exchange and verify GitHub’s published classical host keys.

## Official statements

- [Security improvements for SSH](<https://blog.github.com/changelog/2026-09-22-security-improvements-for-ssh/>) · 2026-09-22
- [Post-quantum security for SSH access on GitHub](<https://blog.github.com/engineering/platform-security/post-quantum-security-for-ssh-access-on-github/>) · 2025-09-15 · Target 2025-09-17
