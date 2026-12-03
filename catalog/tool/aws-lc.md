---
schema_version: 1
id: "aws-lc"
name: "AWS-LC"
kind: "software"
ecosystem: "tool"
vendor: "Amazon Web Services"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "1.68.0"
  algorithm: "X25519MLKEM768"
  note: "The built-in TLS default changed between 1.67.0 and 1.68.0; application and system policies may override it."
  sources:
    - url: "https://raw.githubusercontent.com/aws/aws-lc/v5.15.0/ssl/extensions.cc"
      title: "raw.githubusercontent.com/aws/aws-lc/v5.15.0/ssl/extensions.cc"
      published: null
      accessed: "2026-12-03"
      quote: "kDefaultGroups[] = { SSL_GROUP_X25519_MLKEM768"
    - url: "https://raw.githubusercontent.com/aws/aws-lc/v1.67.0/ssl/extensions.cc"
      title: "raw.githubusercontent.com/aws/aws-lc/v1.67.0/ssl/extensions.cc"
      published: null
      accessed: "2026-12-03"
      quote: "kDefaultGroups[] = { SSL_GROUP_X25519,"
    - url: "https://raw.githubusercontent.com/aws/aws-lc/v1.68.0/ssl/extensions.cc"
      title: "raw.githubusercontent.com/aws/aws-lc/v1.68.0/ssl/extensions.cc"
      published: null
      accessed: "2026-12-03"
      quote: "kDefaultGroups[] = { SSL_GROUP_X25519_MLKEM768,"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA"
  note: "The library supplies the signature primitive."
  sources:
    - url: "https://raw.githubusercontent.com/aws/aws-lc/v5.15.0/crypto/fipsmodule/PQREADME.md"
      title: "raw.githubusercontent.com/aws/aws-lc/v5.15.0/crypto/fipsmodule/PQREADME.md"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA-44 | 1312 | 2560 | 2420"
summary: "Check the consuming TLS stack for an explicit group list."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the consuming TLS stack for an explicit group list.
