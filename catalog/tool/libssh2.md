---
schema_version: 3
description: libssh2 implements an SSH client in C.
description_source: https://raw.githubusercontent.com/libssh2/libssh2/libssh2-1.11.1/src/kex.c
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: libssh2 implements an SSH client in C.
aliases: []
id: libssh2
name: libssh2 SSH client library
kind: software
ecosystem: tool
vendor: The libssh2 project
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  algorithm: X25519, ECDH, FFDHE
  note: libssh2 1.11.1 advertises X25519, NIST-curve ECDH and finite-field DH entries in its SSH key exchange list. Availability depends on the crypto backend; caller preferences can reorder or restrict the list.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/libssh2/libssh2/libssh2-1.11.1/src/kex.c
      title: libssh2 SSH client library upstream source
      published: null
      accessed: 2026-12-10
      quote: curve25519-sha256
    - url: https://raw.githubusercontent.com/libssh2/libssh2/libssh2-1.11.1/src/kex.c
      title: libssh2 1.11.1 ECDH KEX
      published: null
      accessed: 2026-12-10
      quote: ecdh-sha2-nistp256
    - url: https://raw.githubusercontent.com/libssh2/libssh2/libssh2-1.11.1/src/kex.c
      title: libssh2 1.11.1 finite-field DH KEX
      published: null
      accessed: 2026-12-10
      quote: diffie-hellman-group14-sha256
signatures:
  status: not-pq
  algorithm: Ed25519, ECDSA, RSA
  note: libssh2 1.11.1 lists Ed25519, ECDSA and RSA SSH host-key methods in builds that support them.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/libssh2/libssh2/libssh2-1.11.1/src/hostkey.c
      title: libssh2 1.11.1 Ed25519 host keys
      published: null
      accessed: 2026-12-10
      quote: ssh-ed25519
    - url: https://raw.githubusercontent.com/libssh2/libssh2/libssh2-1.11.1/src/hostkey.c
      title: libssh2 1.11.1 ECDSA host keys
      published: null
      accessed: 2026-12-10
      quote: ecdsa-sha2-nistp256
    - url: https://raw.githubusercontent.com/libssh2/libssh2/libssh2-1.11.1/src/hostkey.c
      title: libssh2 1.11.1 RSA host keys
      published: null
      accessed: 2026-12-10
      quote: rsa-sha2-256
summary: libssh2 implements an SSH client in C.
last_verified: 2026-12-10
confidence: primary
---

libssh2 implements an SSH client in C.
