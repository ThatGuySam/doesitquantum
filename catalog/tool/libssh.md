---
schema_version: 3
description: libssh is a library for writing SSH clients and servers.
description_source: https://www.libssh.org/
latest_known_version: 0.12.2
latest_known_version_source: https://www.libssh.org/files/0.12/
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "libssh"
name: "libssh"
kind: "software"
ecosystem: "tool"
vendor: "libssh"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "0.12.0"
  algorithm: "Hybrid sntrup761 or ML-KEM with ECDH"
  note: "Available groups depend on the crypto backend. Applications can override the library defaults. libssh2 is a separate project."
  sources:
    - url: "https://www.libssh.org/2026/02/10/libssh-0-12-0-and-0-11-4-security-releases/"
      title: "libssh 0.12.0 and 0.11.4 security releases"
      published: "2026-02-10"
      accessed: "2026-12-03"
      quote: "Add support for hybrid key exchange mechanisms using Quantum Resistant cryptography for all backends. These are now preferred:"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "Ed25519, ECDSA, RSA"
  note: "The 0.12.0 protocol algorithm tables use classical SSH host and public-key authentication signatures. This includes security-key variants of the classical schemes."
  sources:
    - url: "https://gitlab.com/libssh/libssh-mirror/-/raw/libssh-0.12.0/src/kex.c"
      title: "libssh 0.12.0 SSH algorithm tables"
      published: null
      accessed: "2026-12-03"
      quote: "#define HOSTKEYS \"ssh-ed25519,\" \\ EC_HOSTKEYS \\ \"sk-ssh-ed25519@openssh.com,\" \\ EC_SK_HOSTKEYS \\ \"rsa-sha2-512,\" \\ \"rsa-sha2-256,\" \\ \"ssh-rsa\""
summary: "libssh 0.12.0 prefers hybrid post-quantum key exchange when an SSH client and server offer a compatible algorithm."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "www.libssh.org"
statements:
  - url: "https://www.libssh.org/2026/02/10/libssh-0-12-0-and-0-11-4-security-releases/"
    title: "libssh 0.12.0 and 0.11.4 security releases – libssh"
    publisher: "libssh"
    published: "2026-02-10"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "We are thrilled to announce a new libssh 0.12.0 release bringing several new features including Post-Quantum Crypto Key exchange mechanisms, support for FIDO2/U2F based keys, sshsig signatures (for example for git commits) and GSSAPI Key exchange."
headline_scope: ssh
scope_sources:
  - url: https://www.libssh.org/2026/02/10/libssh-0-12-0-and-0-11-4-security-releases/
    title: libssh 0.12.0 and 0.11.4 security releases
    published: '2026-02-10'
    accessed: '2026-12-03'
    quote: 'Add support for hybrid key exchange mechanisms using Quantum Resistant cryptography for all backends. These are now preferred:'
    id: key-exchange-1
  - url: https://gitlab.com/libssh/libssh-mirror/-/raw/libssh-0.12.0/src/kex.c
    title: libssh 0.12.0 SSH algorithm tables
    published: null
    accessed: '2026-12-03'
    quote: '#define HOSTKEYS "ssh-ed25519," \ EC_HOSTKEYS \ "sk-ssh-ed25519@openssh.com," \ EC_SK_HOSTKEYS \ "rsa-sha2-512," \ "rsa-sha2-256," \ "ssh-rsa"'
    id: signatures-1
scopes:
  - id: ssh
    label: libssh client and server SSH transport
    operation: ssh
    plane: data
    applies_when: libssh 0.12.0 using its documented default key-exchange preference and a compatible peer.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: Available groups depend on the crypto backend. Applications can override the library defaults. libssh2 is a separate project.
        basis: primary
        since_version: 0.12.0
        algorithm: Hybrid sntrup761 or ML-KEM with ECDH
        source_refs:
          - key-exchange-1
      - role: client
        capability: signatures
        status: not-pq
        note: The 0.12.0 protocol algorithm tables use classical SSH host and public-key authentication signatures. This includes security-key variants of the classical schemes.
        basis: primary
        since_version: null
        algorithm: Ed25519, ECDSA, RSA
        source_refs:
          - signatures-1
      - role: server
        capability: key_exchange
        status: pq-default
        note: Available groups depend on the crypto backend. Applications can override the library defaults. libssh2 is a separate project.
        basis: primary
        since_version: 0.12.0
        algorithm: Hybrid sntrup761 or ML-KEM with ECDH
        source_refs:
          - key-exchange-1
      - role: server
        capability: signatures
        status: not-pq
        note: The 0.12.0 protocol algorithm tables use classical SSH host and public-key authentication signatures. This includes security-key variants of the classical schemes.
        basis: primary
        since_version: null
        algorithm: Ed25519, ECDSA, RSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: tool/openssl
    constraint: "*"
    usage: runtime
    source: https://formulae.brew.sh/api/formula/libssh.json
    basis: declared
---

libssh 0.12.0 prefers hybrid post-quantum key exchange when an SSH client and server offer a compatible algorithm.

## Official statements

- [libssh 0.12.0 and 0.11.4 security releases – libssh](<https://www.libssh.org/2026/02/10/libssh-0-12-0-and-0-11-4-security-releases/>) · 2026-02-10
