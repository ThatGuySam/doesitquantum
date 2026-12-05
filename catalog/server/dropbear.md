---
schema_version: 3
description: Dropbear provides a lightweight SSH client and server.
description_source: https://github.com/mkj/dropbear
latest_known_version: DROPBEAR_2026.94
latest_known_version_source: https://api.github.com/repos/mkj/dropbear/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "dropbear"
name: "Dropbear SSH"
kind: "server"
ecosystem: "server"
vendor: "Dropbear Project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "2025.87"
  algorithm: "sntrup761 + X25519, ML-KEM-768 + X25519"
  note: "Upstream enables hybrid methods ahead of classical Curve25519; compact builds can omit them."
  sources:
    - url: "https://raw.githubusercontent.com/mkj/dropbear/master/CHANGES"
      title: "raw.githubusercontent.com/mkj/dropbear/master/CHANGES"
      published: null
      accessed: "2026-12-03"
      quote: "Add post-quantum key exchange."
    - url: "https://raw.githubusercontent.com/mkj/dropbear/master/src/default_options.h"
      title: "raw.githubusercontent.com/mkj/dropbear/master/src/default_options.h"
      published: null
      accessed: "2026-12-03"
      quote: "#define DROPBEAR_SNTRUP761 1 #define DROPBEAR_MLKEM768 1"
    - url: "https://raw.githubusercontent.com/mkj/dropbear/DROPBEAR_2025.87/src/common-algo.c"
      title: "raw.githubusercontent.com/mkj/dropbear/DROPBEAR_2025.87/src/common-algo.c"
      published: null
      accessed: "2026-12-03"
      quote: "\"mlkem768x25519-sha256\", 0, &kex_mlkem768"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RSA, DSS, ECDSA, Ed25519"
  note: "The stock Dropbear SSH key utility documents classical private-key formats for the server and client. This rating covers SSH authentication in the documented build."
  sources:
    - url: "https://raw.githubusercontent.com/mkj/dropbear/DROPBEAR_2025.87/manpages/dropbearkey.1"
      title: "Dropbear 2025.87 dropbearkey manual"
      published: null
      accessed: "2026-12-03"
      quote: "\\fIRSA\\fR, \\fIDSS\\fR, \\fIECDSA\\fR, or \\fIEd25519\\fR format SSH private key"
summary: "Verify that the embedded vendor kept the upstream build options."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "raw.githubusercontent.com/mkj"
statements:
  - url: "https://raw.githubusercontent.com/mkj/dropbear/master/CHANGES"
    title: "Dropbear 2025.87 changelog"
    published: "2025-03-05"
    accessed: "2026-12-03"
    quote: "Add post-quantum key exchange."
    publisher: "Dropbear Project"
    kind: "release-notes"
headline_scope: ssh
scope_sources:
  - url: https://raw.githubusercontent.com/mkj/dropbear/master/CHANGES
    title: raw.githubusercontent.com/mkj/dropbear/master/CHANGES
    published: null
    accessed: '2026-12-03'
    quote: Add post-quantum key exchange.
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/mkj/dropbear/master/src/default_options.h
    title: raw.githubusercontent.com/mkj/dropbear/master/src/default_options.h
    published: null
    accessed: '2026-12-03'
    quote: '#define DROPBEAR_SNTRUP761 1 #define DROPBEAR_MLKEM768 1'
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/mkj/dropbear/DROPBEAR_2025.87/src/common-algo.c
    title: raw.githubusercontent.com/mkj/dropbear/DROPBEAR_2025.87/src/common-algo.c
    published: null
    accessed: '2026-12-03'
    quote: '"mlkem768x25519-sha256", 0, &kex_mlkem768'
    id: key-exchange-3
  - id: signature-evidence-1
    url: https://raw.githubusercontent.com/mkj/dropbear/DROPBEAR_2025.87/manpages/dropbearkey.1
    title: Dropbear 2025.87 dropbearkey manual
    published: null
    accessed: '2026-12-03'
    quote: \fIRSA\fR, \fIDSS\fR, \fIECDSA\fR, or \fIEd25519\fR format SSH private key
scopes:
  - id: ssh
    label: Dropbear upstream SSH listener
    operation: ssh
    plane: data
    applies_when: Stock Dropbear 2025.87 or later with default hybrid methods built in and a compatible SSH client.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        note: Upstream enables hybrid methods ahead of classical Curve25519; compact builds can omit them.
        basis: primary
        since_version: '2025.87'
        algorithm: sntrup761 + X25519, ML-KEM-768 + X25519
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
      - role: server
        capability: signatures
        status: not-pq
        note: The stock Dropbear SSH key utility documents classical private-key formats for the server and client. This rating covers SSH authentication
          in the documented build.
        source_refs:
          - signature-evidence-1
        basis: primary
        since_version: null
        algorithm: RSA, DSS, ECDSA, Ed25519
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Verify that the embedded vendor kept the upstream build options.

## Official statements

- [Dropbear 2025.87 changelog](<https://raw.githubusercontent.com/mkj/dropbear/master/CHANGES>) · 2025-03-05
