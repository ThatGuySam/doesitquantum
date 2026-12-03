---
schema_version: 1
id: "strongswan"
name: "strongSwan"
kind: "app"
ecosystem: "vpn"
vendor: "strongSwan Project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "6.0.0"
  algorithm: "ML-KEM plus classical IKEv2 KE"
  note: "Configure an additional IKE proposal such as x25519-ke1_mlkem768 on both gateways."
  sources:
    - url: "https://www.strongswan.org/blog/2024/12/03/strongswan-6.0.0-released.html"
      title: "strongSwan - strongSwan 6.0.0 Released"
      published: "2024-12-03"
      accessed: "2026-12-03"
      quote: "x25519-ke1_mlkem768 adds ML-KEM-768 as additional key exchange method"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Current stable is 6.1.0; development NEWS lists ML-DSA for 6.2.0."
  sources:
    - url: "https://www.strongswan.org/download.html"
      title: "strongSwan - Download"
      published: null
      accessed: "2026-12-03"
      quote: "Current Release Version: 6.1.0"
    - url: "https://raw.githubusercontent.com/strongswan/strongswan/master/NEWS"
      title: "raw.githubusercontent.com/strongswan/strongswan/master/NEWS"
      published: null
      accessed: "2026-12-03"
      quote: "Added support for ML-DSA via the botan, ml, openssl, pkcs11 and wolfssl plugins."
summary: "Check the IKE proposal, loaded plugins and certificate authentication separately."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "www.strongswan.org"
  - "raw.githubusercontent.com/strongswan"
statements:
  - url: "https://www.strongswan.org/blog/2024/12/03/strongswan-6.0.0-released.html"
    title: "strongSwan 6.0.0 release announcement"
    published: "2024-12-03"
    accessed: "2026-12-03"
    quote: "support for multiple classic and post-quantum key exchanges, supports ML-KEM, changes default crypto plugins"
    publisher: "strongSwan"
    kind: "release-notes"
  - url: "https://raw.githubusercontent.com/strongswan/strongswan/master/NEWS"
    title: "strongSwan development changelog for 6.2.0"
    published: null
    accessed: "2026-12-03"
    quote: "Added support for ML-DSA via the botan, ml, openssl, pkcs11 and wolfssl"
    publisher: "strongSwan"
    kind: "roadmap"
---

Check the IKE proposal, loaded plugins and certificate authentication separately.

## Official statements

- [strongSwan 6.0.0 release announcement](<https://www.strongswan.org/blog/2024/12/03/strongswan-6.0.0-released.html>) · 2024-12-03
- [strongSwan development changelog for 6.2.0](<https://raw.githubusercontent.com/strongswan/strongswan/master/NEWS>) · read 2026-12-03
