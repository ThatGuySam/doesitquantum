---
schema_version: 3
description: Git is a distributed version control system.
description_source: https://git-scm.com/about
latest_known_version: 2.56.1
latest_known_version_source: https://mirrors.edge.kernel.org/pub/software/scm/git/
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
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
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://git-scm.com/docs/git-config
    title: Git - git-config Documentation
    published: null
    accessed: '2026-12-03'
    quote: Name of the SSL backend to use (e.g. "openssl" or "schannel").
    id: key-exchange-1
scopes:
  - id: tls
    label: Git outbound HTTPS
    operation: tls
    plane: data
    applies_when: Distinguish HTTPS from SSH remotes and commit signatures.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: client
        capability: key_exchange
        status: needs-info
        note: Git can select its SSL backend. Check the installed libcurl and its active backend and group settings.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: curl
        target: tool/curl
        version_constraint: Git with its installed libcurl
        applies_when: Distinguish HTTPS from SSH remotes and commit signatures.
        feature: libcurl for Git HTTP remotes
        source_refs:
          - key-exchange-1
        selection: selected
        evaluation:
          status: unresolved
          note: Git’s SSL backend setting applies to the libcurl transport. Verify what libcurl loads.
dependencies:
  - target: homebrew/gettext
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/git.json
    basis: declared
  - target: homebrew/pcre2
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/git.json
    basis: declared
---

Distinguish HTTPS from SSH remotes and commit signatures.
