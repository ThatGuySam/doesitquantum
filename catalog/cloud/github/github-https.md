---
schema_version: 3
description: GitHub serves its website and Git operations over HTTPS.
description_source: https://blog.github.com/changelog/2026-04-20-sunsetting-sha-1-in-https-on-github/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "github-https"
name: "GitHub Git over HTTPS and REST API"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "GitHub"
parent: "github"
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "GitHub documents its HTTPS SHA-1 retirement and separate SSH hybrid rollout. Neither establishes the HTTPS key exchange, and there is no reproducible transcript for the inherited claim."
  sources:
    - url: "https://blog.github.com/changelog/2026-04-20-sunsetting-sha-1-in-https-on-github/"
      title: "GitHub’s HTTPS SHA-1 retirement"
      published: "2026-04-20"
      accessed: "2026-12-03"
      quote: "This impacts browsers that are used to view the GitHub website, any software that uses the GitHub API, and Git clients that push and pull over HTTPS."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The SHA-1 retirement gives no current certificate signature list, and the inherited handshake lacks a reproducible transcript."
  sources:
    - url: "https://blog.github.com/changelog/2026-04-20-sunsetting-sha-1-in-https-on-github/"
      title: "GitHub’s HTTPS SHA-1 retirement"
      published: "2026-04-20"
      accessed: "2026-12-03"
      quote: "This impacts browsers that are used to view the GitHub website, any software that uses the GitHub API, and Git clients that push and pull over HTTPS."
summary: "GitHub documents HTTPS protocol changes. The current HTTPS key exchange and certificate signatures are unverified."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
check:
  - kind: "tls"
    host: "github.com"
    port: 443
  - kind: "tls"
    host: "api.github.com"
    port: 443
headline_scope: tls
scope_sources:
  - url: https://blog.github.com/changelog/2026-04-20-sunsetting-sha-1-in-https-on-github/
    title: GitHub’s HTTPS SHA-1 retirement
    published: 2026-04-20
    accessed: 2026-12-03
    quote: This impacts browsers that are used to view the GitHub website, any software that uses the GitHub API, and Git clients that push and pull over HTTPS.
    id: key-exchange-1
  - url: https://blog.github.com/changelog/2026-04-20-sunsetting-sha-1-in-https-on-github/
    title: GitHub’s HTTPS SHA-1 retirement
    published: 2026-04-20
    accessed: 2026-12-03
    quote: This impacts browsers that are used to view the GitHub website, any software that uses the GitHub API, and Git clients that push and pull over HTTPS.
    id: signatures-1
  - id: trace-provider-3
    url: https://github.com/
    title: github.com:443 · hostname-verified TLS sample
    published: null
    accessed: 2026-12-10
    quote: "Peer Temp Key: X25519, 253 bits"
  - id: trace-provider-4
    url: https://github.com/
    title: github.com:443 · hostname-verified TLS sample
    published: null
    accessed: 2026-12-10
    quote: "Signature Algorithm: ecdsa-with-SHA256"
  - id: trace-provider-5
    url: https://api.github.com/
    title: api.github.com:443 · hostname-verified TLS sample
    published: null
    accessed: 2026-12-10
    quote: "Peer Temp Key: X25519, 253 bits"
  - id: trace-provider-6
    url: https://api.github.com/
    title: api.github.com:443 · hostname-verified TLS sample
    published: null
    accessed: 2026-12-10
    quote: "Signature Algorithm: ecdsa-with-SHA256"
scopes:
  - id: tls
    label: GitHub web and Git HTTPS
    operation: tls
    plane: data
    applies_when: GitHub documents HTTPS protocol changes. The current HTTPS key exchange and certificate signatures are unverified.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: server
        capability: key_exchange
        status: unknown
        note: GitHub’s HTTPS SHA-1 notice documents the endpoints, without publishing their key exchange groups.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: github.com TLS key exchange
    operation: tls
    plane: data
    applies_when: "TLS 1.3 sample at github.com:443 at 2026-12-10T14:53:59Z. Peer Temp Key: X25519, 253 bits. The client offered X25519MLKEM768, X25519 and P-256. Other client offers or endpoints can select different algorithms."
    roles:
      - server
    role_coverage: partial
    role_source_refs:
      - trace-provider-3
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: supplier-1
        role: server
        capability: key_exchange
        group: transport
        target: standard/x25519
        version_constraint: Observed with OpenSSL 3.6.5 on 2026-12-10
        applies_when: "TLS 1.3 sample at github.com:443 at 2026-12-10T14:53:59Z. Peer Temp Key: X25519, 253 bits. The client offered X25519MLKEM768, X25519 and P-256. Other client offers or endpoints can select different algorithms."
        feature: github.com TLS key exchange
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
  - id: trace-3
    label: github.com TLS authentication
    operation: tls
    plane: data
    applies_when: "TLS 1.3 sample at github.com:443 at 2026-12-10T14:53:59Z. Signature Algorithm: ecdsa-with-SHA256. Peer signature type: ecdsa_secp256r1_sha256. Leaf SHA-256 fingerprint 7D:C4:D8:5C:F1:E3:10:97:12:25:BC:9A:92:57:67:90:43:A2:43:D7:0A:3C:C2:A9:1C:C5:D3:89:89:2C:27:76. Other client offers or endpoints can select different algorithms."
    roles:
      - server
    role_coverage: partial
    role_source_refs:
      - trace-provider-4
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: supplier-1
        role: server
        capability: signatures
        group: transport
        target: standard/ecdsa
        version_constraint: Observed with OpenSSL 3.6.5 on 2026-12-10
        applies_when: "TLS 1.3 sample at github.com:443 at 2026-12-10T14:53:59Z. Signature Algorithm: ecdsa-with-SHA256. Peer signature type: ecdsa_secp256r1_sha256. Leaf SHA-256 fingerprint 7D:C4:D8:5C:F1:E3:10:97:12:25:BC:9A:92:57:67:90:43:A2:43:D7:0A:3C:C2:A9:1C:C5:D3:89:89:2C:27:76. Other client offers or endpoints can select different algorithms."
        feature: github.com TLS authentication
        source_refs:
          - trace-provider-4
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
  - id: trace-4
    label: api.github.com TLS key exchange
    operation: tls
    plane: data
    applies_when: "TLS 1.3 sample at api.github.com:443 at 2026-12-10T14:53:59Z. Peer Temp Key: X25519, 253 bits. The client offered X25519MLKEM768, X25519 and P-256. Other client offers or endpoints can select different algorithms."
    roles:
      - server
    role_coverage: partial
    role_source_refs:
      - trace-provider-5
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: supplier-1
        role: server
        capability: key_exchange
        group: transport
        target: standard/x25519
        version_constraint: Observed with OpenSSL 3.6.5 on 2026-12-10
        applies_when: "TLS 1.3 sample at api.github.com:443 at 2026-12-10T14:53:59Z. Peer Temp Key: X25519, 253 bits. The client offered X25519MLKEM768, X25519 and P-256. Other client offers or endpoints can select different algorithms."
        feature: api.github.com TLS key exchange
        source_refs:
          - trace-provider-5
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
  - id: trace-5
    label: api.github.com TLS authentication
    operation: tls
    plane: data
    applies_when: "TLS 1.3 sample at api.github.com:443 at 2026-12-10T14:53:59Z. Signature Algorithm: ecdsa-with-SHA256. Peer signature type: ecdsa_secp256r1_sha256. Leaf SHA-256 fingerprint 30:98:8D:ED:7E:78:99:4B:5C:3F:C1:51:97:7C:02:05:CB:15:EE:1E:B2:47:63:97:51:C5:33:4F:2B:63:0E:32. Other client offers or endpoints can select different algorithms."
    roles:
      - server
    role_coverage: partial
    role_source_refs:
      - trace-provider-6
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: supplier-1
        role: server
        capability: signatures
        group: transport
        target: standard/ecdsa
        version_constraint: Observed with OpenSSL 3.6.5 on 2026-12-10
        applies_when: "TLS 1.3 sample at api.github.com:443 at 2026-12-10T14:53:59Z. Signature Algorithm: ecdsa-with-SHA256. Peer signature type: ecdsa_secp256r1_sha256. Leaf SHA-256 fingerprint 30:98:8D:ED:7E:78:99:4B:5C:3F:C1:51:97:7C:02:05:CB:15:EE:1E:B2:47:63:97:51:C5:33:4F:2B:63:0E:32. Other client offers or endpoints can select different algorithms."
        feature: api.github.com TLS authentication
        source_refs:
          - trace-provider-6
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
---

GitHub documents HTTPS protocol changes. The current HTTPS key exchange and certificate signatures are unverified.
