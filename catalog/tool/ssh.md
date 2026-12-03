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
  status: "pq-opt-in"
  since_version: null
  algorithm: "sntrup761x25519-sha512, mlkem768x25519-sha256"
  note: "SSH peers negotiate a method implemented by both peers."
  sources:
    - url: "https://www.openssh.org/pq.html"
      title: "OpenSSH: Post-Quantum Cryptography"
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
summary: "Check both the negotiated key exchange and the host key."
last_verified: "2026-12-03"
confidence: "unverified"
---

Check both the negotiated key exchange and the host key.
