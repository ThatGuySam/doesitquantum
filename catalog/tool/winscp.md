---
schema_version: 1
id: "winscp"
name: "WinSCP (SFTP and SCP)"
kind: "app"
ecosystem: "tool"
vendor: "WinSCP"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "6.1"
  algorithm: "NTRU Prime + Curve25519; later versions also offer ML-KEM hybrids"
  note: "Applies to SFTP and SCP over SSH. The server, saved preferences, and GSSAPI negotiation can change the result. Review Advanced Site Settings → SSH → Key exchange."
  sources:
    - url: "https://raw.githubusercontent.com/winscp/winscp/6.1/source/core/SessionData.cpp"
      title: "WinSCP 6.1 default key exchange list"
      published: null
      accessed: "2026-12-03"
      quote: "{ kexNTRUHybrid, kexECDH, kexDHGEx"
    - url: "https://winscp.net/eng/docs/ui_login_kex"
      title: "WinSCP key exchange settings"
      published: null
      accessed: "2026-12-03"
      quote: "NTRU Prime / Curve25519 hybrid"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "Ed448, Ed25519, ECDSA, RSA or DSA"
  note: "WinSCP’s documented SSH host-key preferences use classical signatures."
  sources:
    - url: "https://raw.githubusercontent.com/winscp/winscp/master/source/core/SessionData.cpp"
      title: "WinSCP default host-key list"
      published: null
      accessed: "2026-12-03"
      quote: "{ hkED448, hkED25519, hkECDSA, hkRSA, hkDSA, hkWarn }"
summary: "In a new SSH session, WinSCP prefers a hybrid key exchange when the file server offers one."
last_verified: "2026-12-03"
confidence: "primary"
---

In a new SSH session, WinSCP prefers a hybrid key exchange when the file server offers one.
