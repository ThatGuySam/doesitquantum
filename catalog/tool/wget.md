---
schema_version: 3
description: Wget downloads files over the network from a command line.
description_source: https://www.gnu.org/software/wget/
latest_known_version: 1.25.0
latest_known_version_source: https://ftp.gnu.org/gnu/wget/
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "wget"
name: "GNU Wget"
kind: "app"
ecosystem: "tool"
vendor: "GNU Project"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "inherits from: gnutls or openssl; configure selects the backend."
  sources:
    - url: "https://raw.githubusercontent.com/mirror/wget/master/configure.ac"
      title: "raw.githubusercontent.com/mirror/wget/master/configure.ac"
      published: null
      accessed: "2026-12-03"
      quote: "GNU TLS is the default."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The release’s TLS signature selection and matching credentials were not established."
  sources: []
summary: "Read wget --version and check the linked TLS library."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/mirror/wget/master/configure.ac
    title: raw.githubusercontent.com/mirror/wget/master/configure.ac
    published: null
    accessed: '2026-12-03'
    quote: GNU TLS is the default.
    id: key-exchange-1
scopes:
  - id: tls
    label: Wget outbound HTTPS
    operation: tls
    plane: data
    applies_when: Read wget --version and check the linked TLS library.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: client
        capability: key_exchange
        status: needs-info
        note: Wget names GNU TLS as the default build backend. The executable’s linked library and group policy still need verification.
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
        group: gnutls
        target: tool/gnutls
        version_constraint: Installed Wget build linked to GnuTLS
        applies_when: Read wget --version and check the linked TLS library.
        feature: Default Wget TLS build backend
        source_refs:
          - key-exchange-1
        selection: eligible
        evaluation:
          status: unresolved
          note: Verify the linked library and policy.
dependencies:
  - target: homebrew/gettext
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/wget.json
    basis: declared
  - target: homebrew/libidn2
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/wget.json
    basis: declared
  - target: homebrew/libpsl
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/wget.json
    basis: declared
  - target: homebrew/libunistring
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/wget.json
    basis: declared
  - target: tool/openssl
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/wget.json
    basis: declared
---

Read wget --version and check the linked TLS library.
