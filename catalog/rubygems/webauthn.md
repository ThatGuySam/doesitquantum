---
schema_version: 3
description: This Ruby gem adds server-side WebAuthn support for passkeys and security keys.
description_source: https://rubygems.org/api/v1/gems/webauthn.json
latest_known_version: 3.5.2
latest_known_version_source: https://rubygems.org/api/v1/gems/webauthn.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: rubygems/webauthn
dependencies:
  - target: rubygems/android_key_attestation
    constraint: ~> 0.3.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/webauthn/versions/3.5.2.json
    basis: declared
  - target: rubygems/bindata
    constraint: ~> 2.4
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/webauthn/versions/3.5.2.json
    basis: declared
  - target: rubygems/cbor
    constraint: ~> 0.6.2.2
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/webauthn/versions/3.5.2.json
    basis: declared
  - target: rubygems/cose
    constraint: ~> 1.4
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/webauthn/versions/3.5.2.json
    basis: declared
  - target: rubygems/openssl
    constraint: ">= 2.2"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/webauthn/versions/3.5.2.json
    basis: declared
  - target: rubygems/safety_net_attestation
    constraint: ~> 0.5.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/webauthn/versions/3.5.2.json
    basis: declared
  - target: rubygems/tpm-key_attestation
    constraint: ~> 0.14.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/webauthn/versions/3.5.2.json
    basis: declared
id: "webauthn"
name: webauthn (Ruby gem)
kind: "package"
ecosystem: "rubygems"
vendor: "cedarcode"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://rubygems.org/api/v1/gems/webauthn.json"
      title: "RubyGems publisher metadata for webauthn"
      published: null
      accessed: "2026-12-03"
      quote: "WebAuthn ruby server library ― Make your application a W3C Web Authentication conformant Relying Party and allow your users to authenticate with"
signatures:
  status: not-pq
  since_version: null
  algorithm: ES256, PS256, RS256
  note: The Ruby relying-party default offers ES256, PS256 and RS256, which are ECDSA or RSA. Its documented supported algorithm list for 3.5.2 does not include a post-quantum signature scheme.
  sources:
    - id: search-20261210-signatures-1
      url: https://raw.githubusercontent.com/cedarcode/webauthn-ruby/v3.5.2/README.md
      title: raw.githubusercontent.com · v3.5.2/README.md
      published: null
      accessed: 2026-12-11
      quote: 'Default: ["ES256", "PS256", "RS256"]'
    - id: search-20261210-signatures-2
      url: https://raw.githubusercontent.com/cedarcode/webauthn-ruby/v3.5.2/README.md
      title: raw.githubusercontent.com · v3.5.2/README.md
      published: null
      accessed: 2026-12-11
      quote: 'Possible values: "ES256", "ES384", "ES512", "PS256", "PS384", "PS512", "RS256", "RS384", "RS512", "RS1"'
summary: The Ruby WebAuthn relying party defaults to classical ECDSA and RSA algorithms for authentication. Key exchange is outside this credential operation.
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: webauthn
scope_sources:
  - url: https://rubygems.org/api/v1/gems/webauthn.json
    title: RubyGems publisher metadata for webauthn
    published: null
    accessed: '2026-12-03'
    quote: WebAuthn ruby server library ― Make your application a W3C Web Authentication conformant Relying Party and allow your users to authenticate with
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/webauthn.json
    title: RubyGems publisher metadata for webauthn
    published: null
    accessed: '2026-12-03'
    quote: WebAuthn ruby server library ― Make your application a W3C Web Authentication conformant Relying Party and allow your users to authenticate with
    id: signatures-1
  - id: registry-1
    url: https://rubygems.org/api/v2/rubygems/webauthn/versions/3.5.2.json
    title: webauthn 3.5.2 registry dependency declaration
    quote: '{"name":"openssl","requirements":">= 2.2"}'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: webauthn
    label: Ruby WebAuthn relying-party verification
    operation: webauthn
    plane: data
    applies_when: The Ruby WebAuthn relying party defaults to classical ECDSA and RSA algorithms for authentication. Key exchange is outside this credential operation.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: server
        capability: signatures
        status: not-pq
        note: The Ruby relying-party default offers ES256, PS256 and RS256, which are ECDSA or RSA. Its documented supported algorithm list for 3.5.2 does not include a post-quantum signature scheme.
        basis: primary
        since_version: null
        algorithm: ES256, PS256, RS256
        source_refs:
          - search-20261210-signatures-1
          - search-20261210-signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: requirement-1
        role: server
        capability: signatures
        group: openssl
        target: rubygems/openssl
        version_constraint: ">= 2.2"
        applies_when: Check WebAuthn and COSE signatures where this dependency is used.
        feature: Credential signature verification backend
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 3.5.2 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

The Ruby WebAuthn relying party defaults to classical ECDSA and RSA algorithms for authentication. Key exchange is outside this credential operation.
