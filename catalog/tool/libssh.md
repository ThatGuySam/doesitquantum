---
schema_version: 1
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
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The cited documentation establishes key exchange. Evidence for post-quantum signatures is insufficient."
  sources: []
summary: "libssh 0.12.0 prefers hybrid post-quantum key exchange when an SSH client and server offer a compatible algorithm."
last_verified: "2026-12-03"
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
---

libssh 0.12.0 prefers hybrid post-quantum key exchange when an SSH client and server offer a compatible algorithm.

## Official statements

- [libssh 0.12.0 and 0.11.4 security releases – libssh](<https://www.libssh.org/2026/02/10/libssh-0-12-0-and-0-11-4-security-releases/>) · 2026-02-10
