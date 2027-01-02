---
schema_version: 3
description: "Net::SSH: a pure-Ruby implementation of the SSH2 client protocol."
description_source: https://rubygems.org/api/v1/gems/net-ssh.json
latest_known_version: 8.3.1
latest_known_version_source: https://rubygems.org/api/v1/gems/net-ssh.json
latest_known_version_checked: 2027-01-02
status_changed: 2027-01-02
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
  status: "pq-opt-in"
  requires: [client-upgrade-config]
  since_version: "8.3.0"
  algorithm: "mlkem768x25519-sha256"
  note: "Net::SSH offers mlkem768x25519-sha256 first with the net-ssh-ext gem or with OpenSSL 3.5 or later and a Ruby openssl gem that provides OpenSSL::PKey::PKey#decapsulate. The server must also support the hybrid exchange."
  sources:
    - url: "https://raw.githubusercontent.com/net-ssh/net-ssh/v8.3.1/CHANGES.txt"
      title: "Net::SSH 8.3.0 change log in the 8.3.1 release"
      published: null
      accessed: "2027-01-02"
      quote: "Add the mlkem768x25519-sha256 post-quantum hybrid key exchange (ML-KEM-768 + X25519), offered first when OpenSSL has ML-KEM (3.5 or later) and the openssl gem has OpenSSL::PKey::PKey#decapsulate"
    - url: "https://raw.githubusercontent.com/net-ssh/net-ssh/v8.3.1/README.md"
      title: "Net::SSH 8.3.1 optional extension and server fallback"
      published: null
      accessed: "2027-01-02"
      quote: "With the optional `net-ssh-ext` gem installed, net-ssh 8.3.0 and later offer the post-quantum hybrid key exchange\n`mlkem768x25519-sha256` first, and fall back to `curve25519-sha256` with servers that don't support it."
    - url: "https://raw.githubusercontent.com/net-ssh/net-ssh/v8.3.1/lib/net/ssh/transport/algorithms.rb"
      title: "Net::SSH 8.3.1 client preference order"
      published: null
      accessed: "2027-01-02"
      quote: "DEFAULT_ALGORITHMS[:kex].unshift('mlkem768x25519-sha256') if Net::SSH::Transport::Kex::Mlkem768X25519Sha256::SUPPORTED"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The released host and user authentication lists are classical."
  sources:
    - url: "https://raw.githubusercontent.com/net-ssh/net-ssh/v8.3.1/lib/net/ssh/transport/algorithms.rb"
      title: "Net::SSH 8.3.1 host key algorithms"
      published: null
      accessed: "2027-01-02"
      quote: "host_key: %w[ecdsa-sha2-nistp521-cert-v01@openssh.com"
summary: "Since 8.3.0, Net::SSH can prefer hybrid ML-KEM-768 and X25519 with a compatible provider and SSH server. Host and user signatures remain classical."
last_verified: "2027-01-02"
confidence: "primary"
headline_scope: ssh
scope_sources:
  - url: "https://raw.githubusercontent.com/net-ssh/net-ssh/v8.3.1/CHANGES.txt"
    title: "Net::SSH 8.3.0 change log in the 8.3.1 release"
    published: null
    accessed: "2027-01-02"
    quote: "Add the mlkem768x25519-sha256 post-quantum hybrid key exchange (ML-KEM-768 + X25519), offered first when OpenSSL has ML-KEM (3.5 or later) and the openssl gem has OpenSSL::PKey::PKey#decapsulate"
    id: "key-exchange-1"
  - url: "https://raw.githubusercontent.com/net-ssh/net-ssh/v8.3.1/README.md"
    title: "Net::SSH 8.3.1 optional extension and server fallback"
    published: null
    accessed: "2027-01-02"
    quote: "With the optional `net-ssh-ext` gem installed, net-ssh 8.3.0 and later offer the post-quantum hybrid key exchange\n`mlkem768x25519-sha256` first, and fall back to `curve25519-sha256` with servers that don't support it."
    id: "key-exchange-2"
  - url: "https://raw.githubusercontent.com/net-ssh/net-ssh/v8.3.1/lib/net/ssh/transport/algorithms.rb"
    title: "Net::SSH 8.3.1 client preference order"
    published: null
    accessed: "2027-01-02"
    quote: "DEFAULT_ALGORITHMS[:kex].unshift('mlkem768x25519-sha256') if Net::SSH::Transport::Kex::Mlkem768X25519Sha256::SUPPORTED"
    id: "key-exchange-3"
  - url: "https://raw.githubusercontent.com/net-ssh/net-ssh/v8.3.1/lib/net/ssh/transport/algorithms.rb"
    title: "Net::SSH 8.3.1 host key algorithms"
    published: null
    accessed: "2027-01-02"
    quote: "host_key: %w[ecdsa-sha2-nistp521-cert-v01@openssh.com"
    id: "signatures-1"
  - url: "https://rubygems.org/api/v2/rubygems/net-ssh/versions/8.3.1.json"
    title: "Net::SSH 8.3.1 OpenSSL dependency"
    published: null
    accessed: "2027-01-02"
    quote: "{\"name\":\"openssl\",\"requirements\":\">= 3.2.0\"}"
    id: "registry-1"
scopes:
  - id: ssh
    label: Net::SSH outbound transport
    operation: ssh
    plane: data
    applies_when: The Ruby SSH client uses the algorithm lists documented for Net::SSH 8.3.1.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - signatures-1
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: Net::SSH offers mlkem768x25519-sha256 first with the net-ssh-ext gem or with OpenSSL 3.5 or later and a Ruby openssl gem that provides OpenSSL::PKey::PKey#decapsulate. The server must also support the hybrid exchange.
        basis: primary
        since_version: "8.3.0"
        algorithm: mlkem768x25519-sha256
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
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
          note: The 8.3.1 registry record declares this package. Check the installed version and selected configuration for the named operation.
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

Since 8.3.0, Net::SSH can prefer hybrid ML-KEM-768 and X25519 with a compatible provider and SSH server. Host and user signatures remain classical.
