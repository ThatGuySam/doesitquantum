---
schema_version: 1
id: "openssl"
name: "openssl"
kind: "package"
ecosystem: "rubygems"
vendor: "ruby"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "OpenSSL 3.5 provides the default TLS key share. Ruby upstream tests ML-KEM in gem 4.0.0."
  sources:
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/NEWS.md"
      title: "raw.githubusercontent.com · NEWS.md"
      published: null
      accessed: "2026-12-03"
      quote: "The default TLS keyshares have been changed to offer X25519MLKEM768"
    - url: "https://raw.githubusercontent.com/ruby/openssl/v4.0.0/test/openssl/test_ssl.rb"
      title: "raw.githubusercontent.com · test_ssl.rb"
      published: null
      accessed: "2026-12-03"
      quote: "PQC algorithm ML-KEM (FIPS 203) is supported on OpenSSL 3.5 or later."
signatures:
  status: "pq-opt-in"
  since_version: "4.0.0"
  algorithm: "ML-DSA"
  note: "Upstream tests ML-DSA signing and TLS with OpenSSL 3.5 or later."
  sources:
    - url: "https://raw.githubusercontent.com/ruby/openssl/v4.0.0/test/openssl/test_ssl.rb"
      title: "raw.githubusercontent.com · test_ssl.rb"
      published: null
      accessed: "2026-12-03"
      quote: "PQC algorithm ML-DSA (FIPS 204) is supported on OpenSSL 3.5 or later."
    - url: "https://raw.githubusercontent.com/ruby/openssl/v4.0.0/test/openssl/test_pkey.rb"
      title: "raw.githubusercontent.com · test_pkey.rb"
      published: null
      accessed: "2026-12-03"
      quote: "pkey = OpenSSL::PKey.generate_key(\"ML-DSA-44\")"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "github.com/ruby"
statements:
  - url: "https://github.com/ruby/openssl/releases/tag/v4.0.0"
    title: "Ruby OpenSSL 4.0.0 release notes"
    published: "2025-12-15"
    accessed: "2026-12-03"
    quote: "ssl: add post-quantum cryptography (PQC) tests"
    publisher: "Ruby OpenSSL"
    kind: "release-notes"
---

Check the recorded algorithm, minimum version and provider for the feature you use.

## Official statements

- [Ruby OpenSSL 4.0.0 release notes](<https://github.com/ruby/openssl/releases/tag/v4.0.0>) · 2025-12-15
