---
schema_version: 3
description: HAProxy distributes TCP and HTTP traffic across backend servers.
description_source: https://www.haproxy.org/
latest_known_version: 3.5.0
latest_known_version_source: https://www.haproxy.org/
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "haproxy"
name: "HAProxy"
kind: "server"
ecosystem: "server"
vendor: "HAProxy Technologies"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  requires:
    - setting
  status: "pq-opt-in"
  since_version: "3.3 Community Performance / 3.2 Enterprise"
  algorithm: "X25519MLKEM768"
  note: "inherits from: aws-lc in vendor Community Performance 3.3+ or Enterprise 3.2+ packages; the documented configuration puts hybrid curves first."
  sources:
    - url: "https://www.haproxy.com/blog/how-to-enable-post-quantum-cryptography-and-tls-termination-with-haproxy"
      title: "How to enable post-quantum cryptography & TLS termination with HAProxy Email HAProxy TechologiesHAProxy Techologies on FacebookHAProxy Techologies on GitHubHAProxy Techologies on LinkedInHAProxy Techologies on YouTubeHAProxy Techologies on Slack"
      published: null
      accessed: "2026-12-03"
      quote: "HAProxy Enterprise 3.2+ and HAProxy Community 3.3+ support hybrid post-quantum cryptography natively."
    - url: "https://www.haproxy.com/blog/how-to-enable-post-quantum-cryptography-and-tls-termination-with-haproxy"
      title: "How to enable post-quantum cryptography & TLS termination with HAProxy Email HAProxy TechologiesHAProxy Techologies on FacebookHAProxy Techologies on GitHubHAProxy Techologies on LinkedInHAProxy Techologies on YouTubeHAProxy Techologies on Slack"
      published: null
      accessed: "2026-12-03"
      quote: "ssl-default-bind-curves X25519MLKEM768:SecP256r1MLKEM768:X25519:P-384:P-256"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The release’s TLS signature selection and matching credentials were not established."
  sources: []
summary: "Verify the package flavor and both frontend and backend TLS settings."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "www.haproxy.com"
statements:
  - url: "https://www.haproxy.com/blog/how-to-enable-post-quantum-cryptography-and-tls-termination-with-haproxy"
    title: "How to enable post-quantum cryptography and TLS termination with HAProxy"
    published: null
    accessed: "2026-12-03"
    quote: "HAProxy Enterprise 3.2+ and HAProxy Community 3.3+ support hybrid post-quantum cryptography natively."
    publisher: "HAProxy Technologies"
    kind: "documentation"
headline_scope: tls
scope_sources:
  - url: https://www.haproxy.com/blog/how-to-enable-post-quantum-cryptography-and-tls-termination-with-haproxy
    title: How to enable post-quantum cryptography & TLS termination with HAProxy Email HAProxy TechologiesHAProxy Techologies on FacebookHAProxy Techologies on GitHubHAProxy Techologies on LinkedInHAProxy Techologies on YouTubeHAProxy Techologies on Slack
    published: null
    accessed: '2026-12-03'
    quote: HAProxy Enterprise 3.2+ and HAProxy Community 3.3+ support hybrid post-quantum cryptography natively.
    id: key-exchange-1
  - url: https://www.haproxy.com/blog/how-to-enable-post-quantum-cryptography-and-tls-termination-with-haproxy
    title: How to enable post-quantum cryptography & TLS termination with HAProxy Email HAProxy TechologiesHAProxy Techologies on FacebookHAProxy Techologies on GitHubHAProxy Techologies on LinkedInHAProxy Techologies on YouTubeHAProxy Techologies on Slack
    published: null
    accessed: '2026-12-03'
    quote: ssl-default-bind-curves X25519MLKEM768:SecP256r1MLKEM768:X25519:P-384:P-256
    id: key-exchange-2
  - id: haproxy-aws-lc
    url: https://www.haproxy.com/blog/how-to-enable-post-quantum-cryptography-and-tls-termination-with-haproxy
    title: HAProxy TLS termination with PQC
    quote: This works because both versions ship with AWS-LC as their cryptographic library
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: HAProxy frontend TLS with hybrid curves
    operation: tls
    plane: data
    applies_when: HAProxy Technologies Enterprise 3.2+ or Community Performance 3.3+ with hybrid listener curves configured.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - haproxy-aws-lc
    claims:
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: 'inherits from: aws-lc in vendor Community Performance 3.3+ or Enterprise 3.2+ packages; the documented configuration puts hybrid curves first.'
        basis: primary
        since_version: 3.3 Community Performance / 3.2 Enterprise
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: server
        capability: key_exchange
        group: aws-lc
        target: tool/aws-lc
        version_constraint: AWS-LC bundled in the vendor package
        applies_when: HAProxy Technologies Enterprise 3.2+ or Community Performance 3.3+ with hybrid listener curves configured.
        feature: TLS group implementation
        source_refs:
          - haproxy-aws-lc
          - key-exchange-2
        selection: selected
        evaluation:
          status: unresolved
          note: The documented vendor packages ship AWS-LC. The operator selects the TLS policy.
  - id: backend-tls
    label: HAProxy backend TLS connection
    operation: tls
    plane: data
    applies_when: Verify the package flavor and both frontend and backend TLS settings.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
    claims:
      - role: client
        capability: key_exchange
        status: needs-info
        note: The published frontend configuration does not establish the effective groups on backend connections.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Verify the package flavor and both frontend and backend TLS settings.

## Official statements

- [How to enable post-quantum cryptography and TLS termination with HAProxy](<https://www.haproxy.com/blog/how-to-enable-post-quantum-cryptography-and-tls-termination-with-haproxy>) · read 2026-12-03
