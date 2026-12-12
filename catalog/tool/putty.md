---
schema_version: 3
description: PuTTY is a terminal client for SSH and other remote connections.
description_source: https://www.chiark.greenend.org.uk/~sgtatham/putty/
latest_known_version: "0.85"
latest_known_version_source: https://www.chiark.greenend.org.uk/~sgtatham/putty/latest.html
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "putty"
name: "PuTTY"
kind: "app"
ecosystem: "tool"
vendor: "PuTTY Project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "0.78"
  algorithm: "NTRU Prime + Curve25519, ML-KEM hybrids"
  note: "0.78 adds NTRU Prime to the ordered preference map; 0.83 adds ML-KEM."
  sources:
    - url: "https://www.chiark.greenend.org.uk/~sgtatham/putty/changes.html"
      title: "PuTTY Change Log"
      published: null
      accessed: "2026-12-03"
      quote: "NTRU Prime, which has been supported since 0.78."
    - url: "https://the.earth.li/~sgtatham/putty/0.78/putty-0.78.tar.gz"
      title: "PuTTY 0.78 source archive · settings.c"
      published: null
      accessed: "2026-12-03"
      quote: "{ \"ntru-curve25519\", KEX_NTRU_HYBRID, -1, +1 }"
    - url: "https://the.earth.li/~sgtatham/putty/0.78/putty-0.78.tar.gz"
      title: "PuTTY 0.78 source archive · settings.c"
      published: null
      accessed: "2026-12-03"
      quote: "pos = (mapping[i].where < 0 ? n : 0);"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "Ed25519, Ed448, ECDSA, DSA, RSA"
  note: "PuTTY 0.84 documents a classical SSH-2 host key list and classical client key generation. The hybrid SSH key exchange is separate."
  sources:
    - url: "https://www.chiark.greenend.org.uk/~sgtatham/putty/0.84/htmldoc/Chapter4.html#config-ssh-hostkey-order"
      title: "PuTTY 0.84 manual: Host key type selection"
      published: null
      accessed: "2026-12-03"
      quote: "PuTTY currently supports the following host key types:"
    - url: "https://www.chiark.greenend.org.uk/~sgtatham/putty/0.84/htmldoc/Chapter8.html"
      title: "PuTTY 0.84 manual: PuTTYgen"
      published: null
      accessed: "2026-12-03"
      quote: "You can select rsa, dsa, ecdsa, eddsa, ed25519, ed448, or rsa1."
summary: PuTTY prefers hybrid SSH key exchange from 0.78 and adds ML-KEM in 0.83, with a compatible server. Host and user keys remain classical. Check that saved sessions retain the hybrid preference.
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "www.chiark.greenend.org.uk"
statements:
  - url: "https://www.chiark.greenend.org.uk/~sgtatham/putty/changes.html"
    title: "PuTTY change log: release 0.83"
    published: null
    accessed: "2026-12-03"
    quote: "Support for ML-KEM, the NIST-standardised post-quantum key exchange mechanism."
    publisher: "PuTTY"
    kind: "release-notes"
headline_scope: ssh
scope_sources:
  - url: https://www.chiark.greenend.org.uk/~sgtatham/putty/changes.html
    title: PuTTY Change Log
    published: null
    accessed: '2026-12-03'
    quote: NTRU Prime, which has been supported since 0.78.
    id: key-exchange-1
  - url: https://the.earth.li/~sgtatham/putty/0.78/putty-0.78.tar.gz
    title: PuTTY 0.78 source archive · settings.c
    published: null
    accessed: '2026-12-03'
    quote: '{ "ntru-curve25519", KEX_NTRU_HYBRID, -1, +1 }'
    id: key-exchange-2
  - url: https://the.earth.li/~sgtatham/putty/0.78/putty-0.78.tar.gz
    title: PuTTY 0.78 source archive · settings.c
    published: null
    accessed: '2026-12-03'
    quote: 'pos = (mapping[i].where < 0 ? n : 0);'
    id: key-exchange-3
  - url: https://www.chiark.greenend.org.uk/~sgtatham/putty/0.84/htmldoc/Chapter4.html#config-ssh-hostkey-order
    title: 'PuTTY 0.84 manual: Host key type selection'
    published: null
    accessed: '2026-12-03'
    quote: 'PuTTY currently supports the following host key types:'
    id: signatures-1
  - url: https://www.chiark.greenend.org.uk/~sgtatham/putty/0.84/htmldoc/Chapter8.html
    title: 'PuTTY 0.84 manual: PuTTYgen'
    published: null
    accessed: '2026-12-03'
    quote: You can select rsa, dsa, ecdsa, eddsa, ed25519, ed448, or rsa1.
    id: signatures-2
scopes:
  - id: ssh
    label: PuTTY outbound SSH
    operation: ssh
    plane: data
    applies_when: A stock PuTTY session that retains the default hybrid SSH order and a compatible server.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - signatures-1
      - signatures-2
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: 0.78 adds NTRU Prime to the ordered preference map; 0.83 adds ML-KEM.
        basis: primary
        since_version: '0.78'
        algorithm: NTRU Prime + Curve25519, ML-KEM hybrids
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
      - role: client
        capability: signatures
        status: not-pq
        note: PuTTY 0.84 documents a classical SSH-2 host key list and classical client key generation. The hybrid SSH key exchange is separate.
        basis: primary
        since_version: null
        algorithm: Ed25519, Ed448, ECDSA, DSA, RSA
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: homebrew/cairo
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/putty.json
    basis: declared
  - target: homebrew/gdk-pixbuf
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/putty.json
    basis: declared
  - target: homebrew/glib
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/putty.json
    basis: declared
  - target: homebrew/gtk+3
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/putty.json
    basis: declared
  - target: homebrew/pango
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/putty.json
    basis: declared
  - target: standard/x25519
    constraint: Standalone Curve25519 fallback in SSH negotiation.
    usage: possible
    basis: declared
    relationship: fallback
    scope: Standalone Curve25519 fallback in SSH negotiation.
    source: https://www.chiark.greenend.org.uk/~sgtatham/putty/changes.html
---

PuTTY prefers hybrid SSH key exchange from 0.78 and adds ML-KEM in 0.83, with a compatible server. Host and user keys remain classical. Check that saved sessions retain the hybrid preference.

## Official statements

- [PuTTY change log: release 0.83](<https://www.chiark.greenend.org.uk/~sgtatham/putty/changes.html>) · read 2026-12-03
