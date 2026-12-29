---
schema_version: 3
description: A pure Ruby implementation of the SCP client protocol.
description_source: https://rubygems.org/api/v1/gems/net-scp.json
latest_known_version: 4.2.2
latest_known_version_source: https://rubygems.org/api/v1/gems/net-scp.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/net-scp
id: "net-scp"
name: "net-scp"
kind: "package"
ecosystem: "rubygems"
vendor: "net-ssh"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from net-ssh."
  sources:
    - url: "https://rubygems.org/api/v1/gems/net-scp.json"
      title: "RubyGems publisher metadata for net-scp"
      published: null
      accessed: "2026-12-03"
      quote: "A pure Ruby implementation of the SCP client protocol"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from net-ssh."
  sources:
    - url: "https://rubygems.org/api/v1/gems/net-scp.json"
      title: "RubyGems publisher metadata for net-scp"
      published: null
      accessed: "2026-12-03"
      quote: "A pure Ruby implementation of the SCP client protocol"
summary: "Net::SCP depends on Net::SSH for file transfers. SSH key exchange and host authentication depend on the client configuration and remote server."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: ssh
scope_sources:
  - url: https://rubygems.org/api/v1/gems/net-scp.json
    title: RubyGems publisher metadata for net-scp
    published: null
    accessed: '2026-12-03'
    quote: A pure Ruby implementation of the SCP client protocol
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/net-scp.json
    title: RubyGems publisher metadata for net-scp
    published: null
    accessed: '2026-12-03'
    quote: A pure Ruby implementation of the SCP client protocol
    id: signatures-1
  - id: registry-1
    url: https://rubygems.org/api/v2/rubygems/net-scp/versions/4.2.2.json
    title: net-scp 4.2.2 registry dependency declaration
    quote: '{"name":"net-ssh","requirements":">= 2.6.5, < 9.0.0"}'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: ssh
    label: Net::SCP SSH transport
    operation: ssh
    plane: data
    applies_when: The Ruby application transfers files over SCP.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from net-ssh.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: net-ssh
        target: rubygems/net-ssh
        version_constraint: '>= 2.6.5, < 9.0.0'
        applies_when: Net::SCP uses Net::SSH to establish the SSH transport for the transfer.
        feature: SSH client transport used for file transfer
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 4.2.2 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: rubygems/net-ssh
    constraint: ">= 2.6.5, < 9.0.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/net-scp/versions/4.2.2.json
    basis: declared
    relationship: context
    scope: SSH transport. The selected Net::SSH release, Ruby/OpenSSL support and crypto backend determine the available exchange.
---

Net::SCP depends on Net::SSH for file transfers. SSH key exchange and host authentication depend on the client configuration and remote server.
