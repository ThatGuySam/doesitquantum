---
schema_version: 3
description: GitHub serves its website and Git operations over HTTPS.
description_source: https://blog.github.com/changelog/2026-04-20-sunsetting-sha-1-in-https-on-github/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "github-https"
name: "GitHub Git over HTTPS and REST API"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "GitHub"
parent: "github"
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "GitHub documents its HTTPS SHA-1 retirement and separate SSH hybrid rollout. Neither establishes the HTTPS key exchange, and there is no reproducible transcript for the inherited claim."
  sources:
    - url: "https://blog.github.com/changelog/2026-04-20-sunsetting-sha-1-in-https-on-github/"
      title: "GitHub’s HTTPS SHA-1 retirement"
      published: "2026-04-20"
      accessed: "2026-12-03"
      quote: "This impacts browsers that are used to view the GitHub website, any software that uses the GitHub API, and Git clients that push and pull over HTTPS."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The SHA-1 retirement gives no current certificate signature list, and the inherited handshake lacks a reproducible transcript."
  sources:
    - url: "https://blog.github.com/changelog/2026-04-20-sunsetting-sha-1-in-https-on-github/"
      title: "GitHub’s HTTPS SHA-1 retirement"
      published: "2026-04-20"
      accessed: "2026-12-03"
      quote: "This impacts browsers that are used to view the GitHub website, any software that uses the GitHub API, and Git clients that push and pull over HTTPS."
summary: "GitHub documents HTTPS protocol changes. The current HTTPS key exchange and certificate signatures are unverified."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
check:
  - kind: "tls"
    host: "github.com"
    port: 443
  - kind: "tls"
    host: "api.github.com"
    port: 443
headline_scope: tls
scope_sources:
  - url: https://blog.github.com/changelog/2026-04-20-sunsetting-sha-1-in-https-on-github/
    title: GitHub’s HTTPS SHA-1 retirement
    published: '2026-04-20'
    accessed: '2026-12-03'
    quote: This impacts browsers that are used to view the GitHub website, any software that uses the GitHub API, and Git clients that push and pull over HTTPS.
    id: key-exchange-1
  - url: https://blog.github.com/changelog/2026-04-20-sunsetting-sha-1-in-https-on-github/
    title: GitHub’s HTTPS SHA-1 retirement
    published: '2026-04-20'
    accessed: '2026-12-03'
    quote: This impacts browsers that are used to view the GitHub website, any software that uses the GitHub API, and Git clients that push and pull over HTTPS.
    id: signatures-1
scopes:
  - id: tls
    label: GitHub web and Git HTTPS
    operation: tls
    plane: data
    applies_when: GitHub documents HTTPS protocol changes. The current HTTPS key exchange and certificate signatures are unverified.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: server
        capability: key_exchange
        status: unknown
        note: GitHub’s HTTPS SHA-1 notice documents the endpoints, without publishing their key exchange groups.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

GitHub documents HTTPS protocol changes. The current HTTPS key exchange and certificate signatures are unverified.
