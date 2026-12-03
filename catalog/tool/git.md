---
schema_version: 1
id: "git"
name: "Git (HTTPS transport)"
kind: "app"
ecosystem: "tool"
vendor: "Git Project"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "inherits from: curl; SSH remotes instead use the configured SSH client."
  sources:
    - url: "https://git-scm.com/docs/git-config"
      title: "Git - git-config Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "Name of the SSL backend to use (e.g. \"openssl\" or \"schannel\")."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The release’s TLS signature selection and matching credentials were not established."
  sources: []
summary: "Distinguish HTTPS from SSH remotes and commit signatures."
last_verified: "2026-12-03"
confidence: "unverified"
---

Distinguish HTTPS from SSH remotes and commit signatures.
