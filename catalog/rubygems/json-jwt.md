---
schema_version: 3
description: JSON Web Token and its family (JSON Web Signature, JSON Web Encryption and JSON Web Key) in Ruby.
description_source: https://rubygems.org/api/v1/gems/json-jwt.json
latest_known_version: 1.17.3
latest_known_version_source: https://rubygems.org/api/v1/gems/json-jwt.json
latest_known_version_checked: 2027-01-02
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: rubygems/json-jwt
id: "json-jwt"
name: "json-jwt"
kind: "package"
ecosystem: "rubygems"
vendor: "nov"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The released JWE key management path uses conventional RSA or symmetric algorithms."
  sources:
    - url: "https://raw.githubusercontent.com/nov/json-jwt/v1.17.3/lib/json/jwe.rb"
      title: "json-jwt 1.17.3 encryption algorithms"
      published: null
      accessed: "2027-01-02"
      quote: "when :'RSA-OAEP'"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The released JWS selection supports classical and symmetric algorithms."
  sources:
    - url: "https://raw.githubusercontent.com/nov/json-jwt/v1.17.3/lib/json/jws.rb"
      title: "json-jwt 1.17.3 signature algorithms"
      published: null
      accessed: "2027-01-02"
      quote: "[:RS256, :RS384, :RS512]"
summary: "The json-jwt gem supports RSA or symmetric algorithms for JWE key management and classical or symmetric algorithms for JWS."
last_verified: "2027-01-02"
confidence: "primary"
headline_scope: file-encryption
scope_sources:
  - url: https://raw.githubusercontent.com/nov/json-jwt/v1.17.3/lib/json/jwe.rb
    title: json-jwt 1.17.3 encryption algorithms
    published: null
    accessed: '2027-01-02'
    quote: when :'RSA-OAEP'
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/nov/json-jwt/v1.17.3/lib/json/jws.rb
    title: json-jwt 1.17.3 signature algorithms
    published: null
    accessed: '2027-01-02'
    quote: '[:RS256, :RS384, :RS512]'
    id: signatures-1
scopes:
  - id: file-encryption
    label: Local JOSE or XML crypto
    operation: file-encryption
    plane: at-rest
    applies_when: The Ruby application uses json-jwt to encrypt a token or process its signature.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: The released JWE key management path uses conventional RSA or symmetric algorithms.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: The released JWS selection supports classical and symmetric algorithms.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: rubygems/activesupport
    constraint: ">= 4.2"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/json-jwt/versions/1.17.3.json
    basis: declared
  - target: rubygems/aes_key_wrap
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/json-jwt/versions/1.17.3.json
    basis: declared
  - target: rubygems/base64
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/json-jwt/versions/1.17.3.json
    basis: declared
  - target: rubygems/bindata
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/json-jwt/versions/1.17.3.json
    basis: declared
  - target: rubygems/faraday
    constraint: ~> 2.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/json-jwt/versions/1.17.3.json
    basis: declared
  - target: rubygems/faraday-follow_redirects
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/json-jwt/versions/1.17.3.json
    basis: declared
---

The json-jwt gem supports RSA or symmetric algorithms for JWE key management and classical or symmetric algorithms for JWS.
