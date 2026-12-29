---
schema_version: 3
description: Library to handle Ethereum accounts, messages, and transactions.
description_source: https://rubygems.org/api/v1/gems/eth.json
latest_known_version: 0.5.18
latest_known_version_source: https://rubygems.org/api/v1/gems/eth.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: rubygems/eth
dependencies:
  - target: rubygems/base64
    constraint: ~> 0.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/eth/versions/0.5.18.json
    basis: declared
  - target: rubygems/bigdecimal
    constraint: ">= 3.1, < 5.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/eth/versions/0.5.18.json
    basis: declared
  - target: rubygems/bls12-381
    constraint: ~> 0.3
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/eth/versions/0.5.18.json
    basis: declared
  - target: rubygems/forwardable
    constraint: ~> 1.3
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/eth/versions/0.5.18.json
    basis: declared
  - target: rubygems/httpx
    constraint: ~> 1.6
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/eth/versions/0.5.18.json
    basis: declared
  - target: rubygems/keccak
    constraint: ~> 1.3
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/eth/versions/0.5.18.json
    basis: declared
  - target: rubygems/konstructor
    constraint: ~> 1.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/eth/versions/0.5.18.json
    basis: declared
  - target: rubygems/openssl
    constraint: ~> 3.3
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/eth/versions/0.5.18.json
    basis: declared
  - target: rubygems/rbsecp256k1
    constraint: ~> 6.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/eth/versions/0.5.18.json
    basis: declared
  - target: rubygems/scrypt
    constraint: ~> 3.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/eth/versions/0.5.18.json
    basis: declared
id: "eth"
name: "eth"
kind: "package"
ecosystem: "rubygems"
vendor: "q9f"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://rubygems.org/api/v1/gems/eth.json"
      title: "RubyGems publisher metadata for eth"
      published: null
      accessed: "2026-12-03"
      quote: "Library to handle Ethereum accounts, messages, and transactions."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "ECDSA over secp256k1"
  note: "The eth.rb 0.5.18 Ethereum key and signing path use secp256k1."
  sources:
    - url: "https://raw.githubusercontent.com/q9f/eth.rb/v0.5.18/lib/eth/key.rb"
      title: "eth.rb 0.5.18 Ethereum key type"
      published: null
      accessed: "2026-12-03"
      quote: "The {Eth::Key} class to handle Secp256k1 private/public key-pairs."
    - url: "https://raw.githubusercontent.com/q9f/eth.rb/v0.5.18/lib/eth/key.rb"
      title: "eth.rb 0.5.18 recoverable signature call"
      published: null
      accessed: "2026-12-03"
      quote: "context.sign_recoverable(@private_key, blob).compact"
summary: "The eth.rb 0.5.18 signing API uses the classical secp256k1 curve for Ethereum signatures."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: transaction-signing
scope_sources:
  - url: https://rubygems.org/api/v1/gems/eth.json
    title: RubyGems publisher metadata for eth
    published: null
    accessed: '2026-12-03'
    quote: Library to handle Ethereum accounts, messages, and transactions.
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/q9f/eth.rb/v0.5.18/lib/eth/key.rb
    title: eth.rb 0.5.18 Ethereum key type
    published: null
    accessed: '2026-12-03'
    quote: The {Eth::Key} class to handle Secp256k1 private/public key-pairs.
    id: signatures-1
  - url: https://raw.githubusercontent.com/q9f/eth.rb/v0.5.18/lib/eth/key.rb
    title: eth.rb 0.5.18 recoverable signature call
    published: null
    accessed: '2026-12-03'
    quote: context.sign_recoverable(@private_key, blob).compact
    id: signatures-2
  - id: registry-1
    url: https://rubygems.org/api/v2/rubygems/eth/versions/0.5.18.json
    title: eth 0.5.18 registry dependency declaration
    quote: '{"name":"rbsecp256k1","requirements":"~> 6.0"}'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: transaction-signing
    label: Ruby Ethereum signing
    operation: transaction-signing
    plane: data
    applies_when: The Ruby application signs an Ethereum transaction using Eth::Key.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - signatures-2
      - registry-1
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: The eth.rb 0.5.18 Ethereum key and signing path use secp256k1.
        basis: primary
        since_version: null
        algorithm: ECDSA over secp256k1
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: requirement-1
        role: local
        capability: signatures
        group: rbsecp256k1
        target: rubygems/rbsecp256k1
        version_constraint: ~> 6.0
        applies_when: The eth gem uses rbsecp256k1 for the recoverable signature.
        feature: Ethereum secp256k1 signature implementation
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.5.18 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

The eth.rb 0.5.18 signing API uses the classical secp256k1 curve for Ethereum signatures.
