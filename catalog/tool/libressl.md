---
schema_version: 1
id: "libressl"
name: "LibreSSL"
kind: "software"
ecosystem: "tool"
vendor: "OpenBSD"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "4.4.0"
  algorithm: "X25519MLKEM768"
  note: "libtls prefers hybrid in 4.4; the TLS key share appeared in 4.3.0 and the primitive API in 4.2.0."
  sources:
    - url: "https://raw.githubusercontent.com/libressl/portable/master/ChangeLog"
      title: "raw.githubusercontent.com/libressl/portable/master/ChangeLog"
      published: null
      accessed: "2026-12-03"
      quote: "Use X25519MLKEM768 as the preferred group for TLSv1.3 connections in libtls."
    - url: "https://raw.githubusercontent.com/libressl/portable/master/ChangeLog"
      title: "raw.githubusercontent.com/libressl/portable/master/ChangeLog"
      published: null
      accessed: "2026-12-03"
      quote: "Support for MLKEM768_X25519 keyshare in TLS."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "PQ certificate signing or validation in a stable libtls release was not established."
  sources: []
summary: "Check whether the application uses libtls or configures libssl directly."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "raw.githubusercontent.com/libressl"
statements:
  - url: "https://raw.githubusercontent.com/libressl/portable/master/ChangeLog"
    title: "LibreSSL Portable release notes"
    published: null
    accessed: "2026-12-03"
    quote: "Support for MLKEM768_X25519 keyshare in TLS."
    publisher: "LibreSSL"
    kind: "release-notes"
---

Check whether the application uses libtls or configures libssl directly.

## Official statements

- [LibreSSL Portable release notes](<https://raw.githubusercontent.com/libressl/portable/master/ChangeLog>) · read 2026-12-03
