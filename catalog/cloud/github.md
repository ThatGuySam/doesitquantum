---
schema_version: 1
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
    - url: "https://github.blog/changelog/2026-09-22-security-improvements-for-ssh/"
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
last_verified: "2026-12-03"
confidence: "primary"
---

No. GitHub SSH supports hybrid key exchange and Actions OIDC still advertises RS256.
