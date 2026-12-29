---
schema_version: 3
description: "Net::SSH: a pure-Ruby implementation of the SSH2 client protocol."
description_source: https://rubygems.org/api/v1/gems/net-ssh.json
latest_known_version: 8.3.1
latest_known_version_source: https://rubygems.org/api/v1/gems/net-ssh.json
latest_known_version_checked: 2026-12-25
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: rubygems/net-ssh
id: "net-ssh"
name: "net-ssh"
kind: "package"
ecosystem: "rubygems"
vendor: "net-ssh"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The 8.2.0 algorithm list uses classical key exchange. PR 1098 adds mlkem768x25519-sha256 in upstream development."
  sources:
    - url: "https://raw.githubusercontent.com/net-ssh/net-ssh/v8.2.0/lib/net/ssh/transport/algorithms.rb"
      title: "raw.githubusercontent.com · algorithms.rb"
      published: null
      accessed: "2026-12-06"
      quote: "kex: %w[ecdh-sha2-nistp521"
    - url: "https://github.com/net-ssh/net-ssh/pull/1098"
      title: "Upstream development PR for hybrid key exchange"
      published: "2026-12-05"
      accessed: "2026-12-06"
      quote: "Add mlkem768x25519-sha256 key exchange"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The released host and user authentication lists are classical."
  sources:
    - url: "https://raw.githubusercontent.com/net-ssh/net-ssh/v8.2.0/lib/net/ssh/transport/algorithms.rb"
      title: "raw.githubusercontent.com · algorithms.rb"
      published: null
      accessed: "2026-12-06"
      quote: "host_key: %w[ecdsa-sha2-nistp521-cert-v01@openssh.com"
summary: "Net::SSH 8.2.0 lists classical algorithms for SSH key exchange, host authentication and user authentication."
last_verified: "2026-12-06"
confidence: "primary"
headline_scope: ssh
scope_sources:
  - url: https://raw.githubusercontent.com/net-ssh/net-ssh/v8.2.0/lib/net/ssh/transport/algorithms.rb
    title: raw.githubusercontent.com · algorithms.rb
    published: null
    accessed: '2026-12-06'
    quote: 'kex: %w[ecdh-sha2-nistp521'
    id: key-exchange-1
  - url: https://github.com/net-ssh/net-ssh/pull/1098
    title: Upstream development PR for hybrid key exchange
    published: '2026-12-05'
    accessed: '2026-12-06'
    quote: Add mlkem768x25519-sha256 key exchange
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/net-ssh/net-ssh/v8.2.0/lib/net/ssh/transport/algorithms.rb
    title: raw.githubusercontent.com · algorithms.rb
    published: null
    accessed: '2026-12-06'
    quote: 'host_key: %w[ecdsa-sha2-nistp521-cert-v01@openssh.com'
    id: signatures-1
  - id: registry-1
    url: https://rubygems.org/api/v2/rubygems/net-ssh/versions/8.2.0.json
    title: net-ssh 8.2.0 registry dependency declaration
    quote: '{"name":"openssl","requirements":">= 3.2.0"}'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: ssh
    label: Net::SSH outbound transport
    operation: ssh
    plane: data
    applies_when: The Ruby SSH client uses the algorithm lists documented for Net::SSH 8.2.0.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        status: not-pq
        note: The 8.2.0 algorithm list uses classical key exchange. PR 1098 adds mlkem768x25519-sha256 in upstream development.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: client
        capability: signatures
        status: not-pq
        note: The released host and user authentication lists are classical.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: openssl
        target: rubygems/openssl
        version_constraint: '>= 3.2.0'
        applies_when: Net::SSH calls Ruby OpenSSL for the selected SSH key exchange operation.
        feature: Primitive implementation for Net::SSH key exchange
        source_refs:
          - registry-1
          - key-exchange-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 8.2.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: rubygems/logger
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/net-ssh/versions/8.3.1.json
    basis: declared
  - target: rubygems/openssl
    constraint: ">= 3.2.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/net-ssh/versions/8.3.1.json
    basis: declared
---

Net::SSH 8.2.0 lists classical algorithms for SSH key exchange, host authentication and user authentication.
