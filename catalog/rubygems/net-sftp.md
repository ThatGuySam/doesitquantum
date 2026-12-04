---
schema_version: 2
id: "net-sftp"
name: "net-sftp"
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
    - url: "https://rubygems.org/api/v1/gems/net-sftp.json"
      title: "RubyGems publisher metadata for net-sftp"
      published: null
      accessed: "2026-12-03"
      quote: "A pure Ruby implementation of the SFTP client protocol"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from net-ssh."
  sources:
    - url: "https://rubygems.org/api/v1/gems/net-sftp.json"
      title: "RubyGems publisher metadata for net-sftp"
      published: null
      accessed: "2026-12-03"
      quote: "A pure Ruby implementation of the SFTP client protocol"
summary: "Check net-ssh for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: ssh
scope_sources:
  - url: https://rubygems.org/api/v1/gems/net-sftp.json
    title: RubyGems publisher metadata for net-sftp
    published: null
    accessed: '2026-12-03'
    quote: A pure Ruby implementation of the SFTP client protocol
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/net-sftp.json
    title: RubyGems publisher metadata for net-sftp
    published: null
    accessed: '2026-12-03'
    quote: A pure Ruby implementation of the SFTP client protocol
    id: signatures-1
  - id: registry-1
    url: https://rubygems.org/api/v2/rubygems/net-sftp/versions/4.2.0.json
    title: net-sftp 4.2.0 registry dependency declaration
    quote: '{"name":"net-ssh","requirements":">= 5.0.0, < 9.0.0"}'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: ssh
    label: Net::SFTP SSH transport
    operation: ssh
    plane: data
    applies_when: Check net-ssh for the effective algorithms.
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
        version_constraint: '>= 5.0.0, < 9.0.0'
        applies_when: Check net-ssh for the effective algorithms.
        feature: SSH client transport used for file transfer
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 4.2.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

Check net-ssh for the effective algorithms.
