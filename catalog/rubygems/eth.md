---
schema_version: 2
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
summary: "Check Ethereum secp256k1 signatures where this dependency is used."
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
    applies_when: Check Ethereum secp256k1 signatures where this dependency is used.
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
        applies_when: Check Ethereum secp256k1 signatures where this dependency is used.
        feature: Ethereum secp256k1 signature implementation
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.5.18 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

Check Ethereum secp256k1 signatures where this dependency is used.
