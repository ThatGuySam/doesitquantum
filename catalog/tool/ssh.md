---
schema_version: 1
id: "ssh"
name: "SSH"
kind: "protocol"
ecosystem: "tool"
vendor: "IETF"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "9.0"
  algorithm: "sntrup761x25519-sha512 or mlkem768x25519-sha256"
  note: "OpenSSH enables hybrid SSH key exchange by default since 9.0. The negotiated method also depends on the peer."
  sources:
    - url: "https://www.openssh.org/pq.html"
      title: "OpenSSH Post-Quantum Cryptography"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ssh-mldsa44-ed25519"
  note: "OpenSSH implements this SSH signature scheme for compatible keys."
  sources:
    - url: "https://www.openssh.org/releasenotes.html"
      title: "OpenSSH: Release Notes"
      published: null
      accessed: "2026-12-03"
      quote: "enable hybrid post-quantum ssh-mldsa44-ed25519 signature algorithm"
summary: "OpenSSH offers hybrid SSH key exchange by default from 9.0. Check the negotiated group and host key separately."
last_verified: "2026-12-03"
confidence: "primary"
---

OpenSSH offers hybrid SSH key exchange by default from 9.0. Check the negotiated group and host key separately.
