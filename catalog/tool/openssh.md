---
schema_version: 1
id: "openssh"
name: "OpenSSH"
kind: "software"
ecosystem: "tool"
vendor: "OpenBSD"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "9.0"
  algorithm: "mlkem768x25519-sha256"
  note: "9.0 made sntrup761x25519-sha512 the default. 9.9 added mlkem768x25519-sha256 and 10.0 made it the default. From 10.1 the client warns when a connection is not post-quantum."
  sources:
    - url: "https://www.openssh.org/pq.html"
      title: "OpenSSH: post-quantum cryptography"
      published: null
      accessed: "2026-12-03"
    - url: "https://www.openssh.org/releasenotes.html"
      title: "OpenSSH release notes"
      published: null
      accessed: "2026-12-03"
signatures:
  status: "pq-opt-in"
  since_version: "10.6"
  algorithm: "ssh-mldsa44-ed25519"
  note: "10.6 enables the hybrid ML-DSA key type. You still have to generate that key and install it; existing Ed25519, ECDSA and RSA keys are classical."
  sources:
    - url: "https://www.openssh.org/releasenotes.html"
      title: "OpenSSH release notes, 10.6"
      published: "2026-10-06"
      accessed: "2026-12-03"
      quote: "enable hybrid post-quantum ssh-mldsa44-ed25519 signature algorithm"
summary: "Key exchange is post-quantum by default from 9.0. Post-quantum keys exist from 10.6 but you must create them."
last_verified: "2026-12-03"
confidence: "primary"
---

Key exchange is post-quantum by default from 9.0. Post-quantum keys exist from 10.6 but you must create them.
