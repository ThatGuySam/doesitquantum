---
schema_version: 1
id: "ssh"
name: "SSH"
kind: "protocol"
ecosystem: "protocol"
vendor: "IETF"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: null
  algorithm: "mlkem768x25519-sha256"
  note: "Hybrid key exchange is standardised (RFC 10042, RFC 9941) and depends on both ends supporting it."
  sources:
    - url: "https://github.com/ietf-wg-pquip/state-of-protocols-and-pqc"
      title: "IETF PQUIP: state of protocols and PQC (statuses checked 2026-11-10)"
      published: "2026-11-10"
      accessed: "2026-12-03"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ssh-mldsa44-ed25519"
  note: "Composite ML-DSA signatures for SSH are an active working-group draft; OpenSSH 10.6 ships one."
  sources:
    - url: "https://github.com/ietf-wg-pquip/state-of-protocols-and-pqc"
      title: "IETF PQUIP: state of protocols and PQC (statuses checked 2026-11-10)"
      published: "2026-11-10"
      accessed: "2026-12-03"
    - url: "https://www.openssh.org/releasenotes.html"
      title: "OpenSSH release notes, 10.6"
      published: "2026-10-06"
      accessed: "2026-12-03"
      quote: "enable hybrid post-quantum ssh-mldsa44-ed25519 signature algorithm"
summary: "Post-quantum key exchange is standard and widely on by default; post-quantum host and user keys are new."
last_verified: "2026-12-03"
confidence: "primary"
---

Post-quantum key exchange is standard and widely on by default; post-quantum host and user keys are new.
