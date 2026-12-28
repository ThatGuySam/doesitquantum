---
schema_version: 3
description: AWS-LC is a cryptographic library maintained by Amazon Web Services.
description_source: https://github.com/aws/aws-lc
latest_known_version: v5.19.0
latest_known_version_source: https://github.com/aws/aws-lc/releases.atom
latest_known_version_checked: 2026-12-22
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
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
  requires: [api-call]
  since_version: null
  algorithm: "ML-DSA"
  note: "The library supplies the signature primitive."
  sources:
    - url: "https://raw.githubusercontent.com/aws/aws-lc/v5.15.0/crypto/fipsmodule/PQREADME.md"
      title: "raw.githubusercontent.com/aws/aws-lc/v5.15.0/crypto/fipsmodule/PQREADME.md"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA-44 | 1312 | 2560 | 2420"
    - url: "https://raw.githubusercontent.com/aws/aws-lc/v5.15.0/include/openssl/evp.h"
      title: "AWS-LC 5.15.0 ML-DSA key import API"
      published: null
      accessed: "2026-12-28"
      quote: "For ML-DSA use EVP_PKEY_pqdsa_new_raw_private_key."
summary: "Check the consuming TLS stack for an explicit group list."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/aws/aws-lc/v5.15.0/ssl/extensions.cc
    title: raw.githubusercontent.com/aws/aws-lc/v5.15.0/ssl/extensions.cc
    published: null
    accessed: '2026-12-03'
    quote: kDefaultGroups[] = { SSL_GROUP_X25519_MLKEM768
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/aws/aws-lc/v1.67.0/ssl/extensions.cc
    title: raw.githubusercontent.com/aws/aws-lc/v1.67.0/ssl/extensions.cc
    published: null
    accessed: '2026-12-03'
    quote: kDefaultGroups[] = { SSL_GROUP_X25519,
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/aws/aws-lc/v1.68.0/ssl/extensions.cc
    title: raw.githubusercontent.com/aws/aws-lc/v1.68.0/ssl/extensions.cc
    published: null
    accessed: '2026-12-03'
    quote: kDefaultGroups[] = { SSL_GROUP_X25519_MLKEM768,
    id: key-exchange-3
  - url: https://raw.githubusercontent.com/aws/aws-lc/v5.15.0/crypto/fipsmodule/PQREADME.md
    title: raw.githubusercontent.com/aws/aws-lc/v5.15.0/crypto/fipsmodule/PQREADME.md
    published: null
    accessed: '2026-12-03'
    quote: ML-DSA-44 | 1312 | 2560 | 2420
    id: signatures-1
scopes:
  - id: tls
    label: AWS-LC default TLS group list
    operation: tls
    plane: data
    applies_when: AWS-LC 1.68.0 or later using its own default TLS group order.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: The built-in group order places the hybrid first. Server selection also depends on the application and the peer offer.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-3
      - role: server
        capability: key_exchange
        status: needs-info
        note: The built-in group order places the hybrid first. Server selection also depends on the application and the peer offer.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-3
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: mldsa-api
    label: AWS-LC ML-DSA primitive
    operation: signing
    plane: data
    applies_when: Check the consuming TLS stack for an explicit group list.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - signatures-1
    claims:
      - role: local
        capability: signatures
        status: pq-opt-in
        note: The library supplies the signature primitive.
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: standard/ecdh
    constraint: Classical 1.67.0 baseline. The preferred hybrid applies starting with 1.68.0.
    usage: possible
    basis: declared
    relationship: fallback
    scope: Classical 1.67.0 baseline. The preferred hybrid applies starting with 1.68.0.
    source: https://raw.githubusercontent.com/aws/aws-lc/v1.67.0/ssl/extensions.cc
  - target: standard/x25519
    constraint: Classical 1.67.0 baseline. The preferred hybrid applies starting with 1.68.0.
    usage: possible
    basis: declared
    relationship: fallback
    scope: Classical 1.67.0 baseline. The preferred hybrid applies starting with 1.68.0.
    source: https://raw.githubusercontent.com/aws/aws-lc/v1.67.0/ssl/extensions.cc
---

Check the consuming TLS stack for an explicit group list.
