---
schema_version: 3
description: Vault is a Ruby API client for interacting with a Vault server.
description_source: https://rubygems.org/api/v1/gems/vault.json
latest_known_version: 0.20.1
latest_known_version_source: https://rubygems.org/api/v1/gems/vault.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/vault
id: "vault"
name: "vault"
kind: "package"
ecosystem: "rubygems"
vendor: "hashicorp"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Net::HTTP TLS and explicitly selected Vault operations."
  sources:
    - url: "https://rubygems.org/api/v1/gems/vault.json"
      title: "RubyGems publisher metadata for vault"
      published: null
      accessed: "2026-12-03"
      quote: "Vault is a Ruby API client for interacting with a Vault server."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Net::HTTP TLS and explicitly selected Vault operations."
  sources:
    - url: "https://rubygems.org/api/v1/gems/vault.json"
      title: "RubyGems publisher metadata for vault"
      published: null
      accessed: "2026-12-03"
      quote: "Vault is a Ruby API client for interacting with a Vault server."
summary: "Check Net::HTTP TLS and explicitly selected Vault operations for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/vault.json
    title: RubyGems publisher metadata for vault
    published: null
    accessed: '2026-12-03'
    quote: Vault is a Ruby API client for interacting with a Vault server.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/vault.json
    title: RubyGems publisher metadata for vault
    published: null
    accessed: '2026-12-03'
    quote: Vault is a Ruby API client for interacting with a Vault server.
    id: signatures-1
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: Check Net::HTTP TLS and explicitly selected Vault operations for the effective algorithms.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from Net::HTTP TLS and explicitly selected Vault operations.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: rubygems/aws-sigv4
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/vault/versions/0.20.1.json
    basis: declared
  - target: rubygems/base64
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/vault/versions/0.20.1.json
    basis: declared
  - target: rubygems/net-http-persistent
    constraint: ~> 4.0, >= 4.0.2
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/vault/versions/0.20.1.json
    basis: declared
---

Check Net::HTTP TLS and explicitly selected Vault operations for the effective algorithms.
