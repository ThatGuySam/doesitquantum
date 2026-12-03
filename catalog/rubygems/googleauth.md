---
schema_version: 1
id: "googleauth"
name: "googleauth"
kind: "package"
ecosystem: "rubygems"
vendor: "googleapis"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from the configured Ruby HTTPS transport."
  sources:
    - url: "https://rubygems.org/api/v1/gems/googleauth.json"
      title: "RubyGems publisher metadata for googleauth"
      published: null
      accessed: "2026-12-03"
      quote: "Implements simple authorization for accessing Google APIs, and provides support for Application Default Credentials."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The shipped service-account JWT signing path uses RSA."
  sources:
    - url: "https://raw.githubusercontent.com/googleapis/google-auth-library-ruby/main/lib/googleauth/service_account.rb"
      title: "raw.githubusercontent.com · service_account.rb"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSL::PKey::RSA.new(private_key)"
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
---

Review the package’s key exchange and signature paths where it is used.
