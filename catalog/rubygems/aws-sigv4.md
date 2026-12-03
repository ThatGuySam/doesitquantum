---
schema_version: 1
id: "aws-sigv4"
name: "aws-sigv4"
kind: "package"
ecosystem: "rubygems"
vendor: "aws"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://rubygems.org/api/v1/gems/aws-sigv4.json"
      title: "RubyGems publisher metadata for aws-sigv4"
      published: null
      accessed: "2026-12-03"
      quote: "Amazon Web Services Signature Version 4 signing library. Generates sigv4 signature for HTTP requests."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "SigV4 is HMAC and SigV4a uses classical ECDSA P-256."
  sources:
    - url: "https://raw.githubusercontent.com/aws/aws-sdk-ruby/version-3/gems/aws-sigv4/lib/aws-sigv4/signer.rb"
      title: "raw.githubusercontent.com · signer.rb"
      published: null
      accessed: "2026-12-03"
      quote: "AWS4-ECDSA-P256-SHA256"
summary: "Check SigV4 HMAC and SigV4a ECDSA where this dependency is used."
last_verified: "2026-12-03"
confidence: "primary"
---

Check SigV4 HMAC and SigV4a ECDSA where this dependency is used.
