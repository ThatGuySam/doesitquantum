---
schema_version: 1
id: "erlang-otp"
name: "Erlang/OTP (TLS and SSH)"
kind: "runtime"
ecosystem: "runtime"
vendor: "Erlang/OTP"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "29.0"
  algorithm: "ML-KEM-768 + X25519"
  note: "Use a crypto backend that supports the hybrid group. OTP can negotiate a classical exchange with an older peer."
  sources:
    - url: "https://www.erlang.org/blog/highlights-otp-29/"
      title: "Erlang/OTP 29 Highlights"
      published: null
      accessed: "2026-12-03"
      quote: "by default the most preferred key exchange algorithm is now a hybrid quantum-resistant algorithm combining ML-KEM-768 with X25519."
signatures:
  status: "pq-opt-in"
  since_version: "29.0"
  algorithm: "ML-DSA or SLH-DSA (TLS)"
  note: "TLS can use these signatures when the operator provisions a suitable certificate and the peer supports it. The signature rating applies to TLS."
  sources:
    - url: "https://www.erlang.org/downloads/29"
      title: "Erlang/OTP 29 release"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA and SLH-DSA the most preferred signature algorithms where such a certificate is configured."
summary: "OTP 29 prefers hybrid key exchange for TLS and SSH connections to compatible peers."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "www.erlang.org"
statements:
  - url: "https://www.erlang.org/blog/highlights-otp-29/"
    title: "Erlang/OTP 29 Highlights - Erlang/OTP"
    publisher: "Erlang/OTP"
    published: null
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "For both the ssl and ssh applications, by default the most preferred key exchange algorithm is now a hybrid quantum-resistant algorithm combining ML-KEM-768 with X25519."
  - url: "https://www.erlang.org/doc/apps/ssl/notes.html"
    title: "Erlang SSL release notes"
    published: null
    accessed: "2026-12-03"
    quote: "The post-quantum hybrid algorithm x25519mlkem768 is now the most preferred key exchange group in the default configuration."
    publisher: "Erlang/OTP"
    kind: "release-notes"
---

OTP 29 prefers hybrid key exchange for TLS and SSH connections to compatible peers.

## Official statements

- [Erlang/OTP 29 Highlights - Erlang/OTP](<https://www.erlang.org/blog/highlights-otp-29/>) · read 2026-12-03
- [Erlang SSL release notes](<https://www.erlang.org/doc/apps/ssl/notes.html>) · read 2026-12-03
