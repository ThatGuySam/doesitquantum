---
schema_version: 3
description: OpenSSL for Ruby provides access to SSL/TLS and general-purpose cryptography based on the OpenSSL library.
description_source: https://rubygems.org/api/v1/gems/openssl.json
latest_known_version: 4.1.0
latest_known_version_source: https://rubygems.org/api/v1/gems/openssl.json
latest_known_version_checked: 2026-12-15
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: rubygems/openssl
id: "openssl"
name: openssl (Ruby gem)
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
  requires:
    - api-call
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
summary: "Ruby can inherit the X25519MLKEM768 TLS offer from OpenSSL 3.5. The openssl gem also supports signing with an explicitly selected ML-DSA key."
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
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/NEWS.md
    title: raw.githubusercontent.com · NEWS.md
    published: null
    accessed: '2026-12-03'
    quote: The default TLS keyshares have been changed to offer X25519MLKEM768
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/ruby/openssl/v4.0.0/test/openssl/test_ssl.rb
    title: raw.githubusercontent.com · test_ssl.rb
    published: null
    accessed: '2026-12-03'
    quote: PQC algorithm ML-KEM (FIPS 203) is supported on OpenSSL 3.5 or later.
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/ruby/openssl/v4.0.0/test/openssl/test_ssl.rb
    title: raw.githubusercontent.com · test_ssl.rb
    published: null
    accessed: '2026-12-03'
    quote: PQC algorithm ML-DSA (FIPS 204) is supported on OpenSSL 3.5 or later.
    id: signatures-1
  - url: https://raw.githubusercontent.com/ruby/openssl/v4.0.0/test/openssl/test_pkey.rb
    title: raw.githubusercontent.com · test_pkey.rb
    published: null
    accessed: '2026-12-03'
    quote: pkey = OpenSSL::PKey.generate_key("ML-DSA-44")
    id: signatures-2
  - id: ruby-ssl-context
    url: https://ruby.github.io/openssl/OpenSSL/SSL.html
    title: Ruby OpenSSL TLS connection parameters
    quote: to set up the parameters for a TLS
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: Ruby OpenSSL binding TLS
    operation: tls
    plane: data
    applies_when: The application uses Ruby OpenSSL for TLS. The linked library and the configured groups determine which key shares it offers.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - signatures-2
      - ruby-ssl-context
    claims:
      - role: client
        capability: key_exchange
        status: needs-info
        note: The gem provides bindings. The linked build and socket context determine the effective group list.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - ruby-ssl-context
      - role: server
        capability: key_exchange
        status: needs-info
        note: The gem provides bindings. The linked build and socket context determine the effective group list.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - ruby-ssl-context
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: openssl
        target: tool/openssl
        version_constraint: OpenSSL 3.5 or later for built-in hybrid TLS
        applies_when: The Ruby binding uses OpenSSL 3.5 with its default TLS groups intact to offer X25519MLKEM768.
        feature: Linked native OpenSSL TLS implementation
        source_refs:
          - key-exchange-1
          - ruby-ssl-context
        selection: selected
        evaluation:
          status: unresolved
          note: The OpenSSL release supports the group. Verify the library loaded by the gem.
  - id: signing-api
    label: Ruby OpenSSL explicit signature API
    operation: signing
    plane: data
    applies_when: The Ruby application selects an ML-DSA key for signing through OpenSSL::PKey.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - signatures-2
    claims:
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Upstream tests ML-DSA signing and TLS with OpenSSL 3.5 or later.
        basis: primary
        since_version: 4.0.0
        algorithm: ML-DSA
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
        group: openssl
        target: tool/openssl
        version_constraint: Native OpenSSL library with ML-DSA
        applies_when: The Ruby binding calls OpenSSL 3.5 or later for the selected ML-DSA signature algorithm.
        feature: Native ML-DSA support
        source_refs:
          - signatures-1
        selection: selected
        evaluation:
          status: unresolved
          note: Use the installed library and gem versions to verify availability.
dependencies:
  - target: rubygems/jruby-openssl
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/openssl/versions/4.1.0.json
    basis: declared
  - target: tool/openssl
    constraint: Ruby OpenSSL 4.0.2 linked to OpenSSL
    basis: declared
    usage: possible
    phase: runtime
    source: https://raw.githubusercontent.com/ruby/openssl/v4.0.2/README.md
---

Ruby can inherit the X25519MLKEM768 TLS offer from OpenSSL 3.5. The openssl gem also supports signing with an explicitly selected ML-DSA key.

## Official statements

- [Ruby OpenSSL 4.0.0 release notes](<https://github.com/ruby/openssl/releases/tag/v4.0.0>) · 2025-12-15
