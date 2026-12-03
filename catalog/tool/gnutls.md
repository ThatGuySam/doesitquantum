---
schema_version: 1
id: "gnutls"
name: "GnuTLS"
kind: "software"
ecosystem: "tool"
vendor: "GnuTLS Project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "3.8.7"
  algorithm: "X25519MLKEM768"
  note: "3.8.7 offered draft Kyber via liboqs; 3.8.8 added final ML-KEM, 3.8.9 added leancrypto and 3.8.10 retained leancrypto only."
  sources:
    - url: "https://raw.githubusercontent.com/gnutls/gnutls/master/NEWS"
      title: "raw.githubusercontent.com/gnutls/gnutls/master/NEWS"
      published: null
      accessed: "2026-12-03"
      quote: "Experimental support for X25519MLKEM768 and SecP256r1MLKEM768 key exchange in TLS 1.3"
    - url: "https://raw.githubusercontent.com/gnutls/gnutls/master/NEWS"
      title: "raw.githubusercontent.com/gnutls/gnutls/master/NEWS"
      published: null
      accessed: "2026-12-03"
      quote: "support for post-quantum cryptography (PQC) is now only provided through leancrypto"
    - url: "https://raw.githubusercontent.com/gnutls/gnutls/master/NEWS"
      title: "raw.githubusercontent.com/gnutls/gnutls/master/NEWS"
      published: null
      accessed: "2026-12-03"
      quote: "this key exchange is disabled by default and can be enabled with the --with-liboqs configure option"
signatures:
  status: "pq-opt-in"
  since_version: "3.8.9"
  algorithm: "ML-DSA"
  note: "3.8.9 provided experimental signing and 3.8.10 added TLS handshake signatures."
  sources:
    - url: "https://raw.githubusercontent.com/gnutls/gnutls/master/NEWS"
      title: "raw.githubusercontent.com/gnutls/gnutls/master/NEWS"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA signatures can now be used in TLS"
summary: "Check the distribution build and effective priority string."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "raw.githubusercontent.com/gnutls"
statements:
  - url: "https://raw.githubusercontent.com/gnutls/gnutls/master/NEWS"
    title: "GnuTLS NEWS -- History of user-visible changes. -*- outline -*-"
    publisher: "GnuTLS Project"
    published: null
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "Experimental support for X25519MLKEM768 and SecP256r1MLKEM768 key exchange in TLS 1.3"
---

Check the distribution build and effective priority string.

## Official statements

- [GnuTLS NEWS -- History of user-visible changes. -&#42;- outline -&#42;-](<https://raw.githubusercontent.com/gnutls/gnutls/master/NEWS>) · read 2026-12-03
