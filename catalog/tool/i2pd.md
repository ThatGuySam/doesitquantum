---
schema_version: 1
id: "i2pd"
name: "i2pd (C++ I2P router)"
kind: "software"
ecosystem: "tool"
vendor: "PurpleI2P"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "2.58.0"
  algorithm: "ML-KEM-768 + X25519"
  note: "The tunnel configuration includes both hybrid and classical destination encryption types. The peer and local crypto backend determine which can be used."
  sources:
    - url: "https://github.com/PurpleI2P/i2pd/releases/tag/2.58.0"
      title: "i2pd 2.58.0 release"
      published: "2025-09-08"
      accessed: "2026-12-03"
      quote: "Post-quantum end-to-end crypto(ML-KEM-512, ML-KEM-768, ML-KEM-1024) support if OpenSSL >= 3.5.0. Enable it by default"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "Ed25519"
  note: "The documented default signature type for these tunnel destinations is Ed25519."
  sources:
    - url: "https://docs.i2pd.website/en/latest/user-guide/tunnels/"
      title: "I2P tunnels configuration"
      published: null
      accessed: "2026-12-03"
      quote: "ED25519-SHA512"
summary: "i2pd enables hybrid end-to-end encryption between compatible I2P destinations in builds linked with OpenSSL 3.5.0 or later."
last_verified: "2026-12-03"
confidence: "primary"
---

i2pd enables hybrid end-to-end encryption between compatible I2P destinations in builds linked with OpenSSL 3.5.0 or later.
