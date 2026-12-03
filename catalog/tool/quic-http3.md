---
schema_version: 1
id: "quic-http3"
name: "QUIC / HTTP/3"
kind: "protocol"
ecosystem: "tool"
vendor: "IETF"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "inherits from: tls-1-3 with RFC 10024 groups"
  sources:
    - url: "https://www.rfc-editor.org/rfc/rfc9001.txt"
      title: "IETF RFC 9001"
      published: null
      accessed: "2026-12-03"
      quote: "QUIC [QUIC-TRANSPORT] is secured using TLS [TLS13]"
    - url: "https://www.rfc-editor.org/rfc/rfc10024.txt"
      title: "IETF RFC 10024"
      published: null
      accessed: "2026-12-03"
      quote: "This document defines three hybrid key agreement mechanisms for TLS 1.3"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA"
  note: "inherits from: tls-1-3 with a compatible signing credential"
  sources:
    - url: "https://www.rfc-editor.org/rfc/rfc9001.txt"
      title: "IETF RFC 9001"
      published: null
      accessed: "2026-12-03"
      quote: "QUIC [QUIC-TRANSPORT] is secured using TLS [TLS13]"
    - url: "https://www.iana.org/assignments/tls-parameters/tls-signaturescheme.csv"
      title: "www.iana.org/assignments/tls-parameters/tls-signaturescheme.csv"
      published: null
      accessed: "2026-12-03"
      quote: "0x0904,mldsa44,N"
summary: "Check the QUIC TLS handshake separately from an HTTPS connection over TCP."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the QUIC TLS handshake separately from an HTTPS connection over TCP.
