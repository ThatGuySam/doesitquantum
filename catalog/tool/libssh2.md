---
schema_version: 3
description: libssh2 implements an SSH client in C.
description_source: https://raw.githubusercontent.com/libssh2/libssh2/libssh2-1.11.1/src/kex.c
latest_known_version: "1.11.1"
latest_known_version_source: https://libssh2.org/
latest_known_version_checked: 2027-01-02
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
  note: libssh2 1.11.1 advertises X25519, NIST-curve ECDH and finite-field DH entries in its SSH key exchange list. Availability depends on the crypto backend; caller preferences can reorder or restrict the list. The upstream 1.11.2 development changelog lists hybrid ML-KEM key exchange with OpenSSL 3.5.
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
    - url: https://libssh2.org/
      title: "libssh2 stable download"
      published: null
      accessed: "2026-12-12"
      quote: "libssh2 1.11.1, released on 2024-10-16."
    - url: https://raw.githubusercontent.com/libssh2/libssh2/master/RELEASE-NOTES
      title: "libssh2 1.11.2 development changelog"
      published: null
      accessed: "2026-12-12"
      quote: "add hybrid ML-KEM KEX algorithms support with OpenSSL 3.5"
signatures:
  status: not-pq
  algorithm: Ed25519, ECDSA, RSA
  note: libssh2 1.11.1 lists Ed25519, ECDSA and RSA SSH host-key methods in builds that support them. The development notes say that libssh2 does not support the ML-DSA host keys in its tests.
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
    - url: "https://raw.githubusercontent.com/libssh2/libssh2/master/RELEASE-NOTES"
      title: "libssh2 development notes on test host keys"
      published: null
      accessed: "2027-01-02"
      quote: "tests: add ML-DSA host keys (not used or supported by libssh2)"
summary: libssh2 implements an SSH client in C.
last_verified: 2027-01-02
confidence: primary
---

libssh2 implements an SSH client in C.
