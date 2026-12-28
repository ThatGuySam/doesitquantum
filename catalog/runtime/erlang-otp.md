---
schema_version: 3
description: Erlang/OTP provides the Erlang runtime and libraries for concurrent and distributed programs.
description_source: https://github.com/erlang/otp
latest_known_version: OTP-29.2.1
latest_known_version_source: https://github.com/erlang/otp/releases.atom
latest_known_version_checked: 2026-12-21
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "erlang-otp"
name: "Erlang/OTP (TLS and SSH)"
kind: "runtime"
ecosystem: "runtime"
vendor: "Erlang/OTP"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: pq-default
  since_version: "29.0"
  algorithm: ML-KEM-768 + X25519
  note: Use a crypto backend that supports the hybrid group. OTP can negotiate a classical exchange with an older peer. OTP 29.2 also adds mlkem768nistp256-sha256 and mlkem1024nistp384-sha384 to SSH, enabled by default and placed last in the key exchange list.
  sources:
    - url: https://www.erlang.org/blog/highlights-otp-29/
      title: Erlang/OTP 29 Highlights
      published: null
      accessed: 2026-12-03
      quote: by default the most preferred key exchange algorithm is now a hybrid quantum-resistant algorithm combining ML-KEM-768 with X25519.
    - url: https://github.com/erlang/otp/releases/tag/OTP-29.2
      title: Erlang/OTP 29.2 release notes
      published: null
      accessed: 2026-12-09
      quote: The two methods are enabled by default and placed last in the key exchange list
signatures:
  status: pq-opt-in
  requires: [setting]
  since_version: "28.1"
  algorithm: ML-DSA or SLH-DSA (TLS)
  note: For TLS 1.3, configure a certificate and matching key for ML-DSA from OTP 28.1 or SLH-DSA from OTP 28.3. The peer must support the chosen scheme. OTP 29.2 (ssh) adds ssh-mldsa-44/65/87 host keys and user authentication, disabled by default because the specification is still an Internet-Draft; they need crypto with OpenSSL 3.5 or later.
  sources:
    - url: https://www.erlang.org/downloads/29
      title: Erlang/OTP 29 release
      published: null
      accessed: 2026-12-03
      quote: ML-DSA and SLH-DSA the most preferred signature algorithms where such a certificate is configured.
    - url: https://github.com/erlang/otp/releases/tag/OTP-29.2
      title: Erlang/OTP 29.2 release notes
      published: null
      accessed: 2026-12-09
      quote: Because their specification is still an Internet-Draft, the algorithms are disabled by default.
    - url: "https://raw.githubusercontent.com/erlang/otp/OTP-29.0/lib/ssl/src/ssl.erl"
      title: "Erlang/OTP 29 TLS credential selection"
      published: null
      accessed: "2026-12-28"
      quote: "`{certs_keys, CertsKeys}`** - At least one certificate and key pair."
    - url: "https://raw.githubusercontent.com/erlang/otp/OTP-28.3/lib/ssl/src/ssl.erl"
      title: "Erlang/OTP 28.3 TLS signature scheme availability"
      published: null
      accessed: "2026-12-28"
      quote: "Supported in TLS-1.3 only. ML-DSA since 28.1, SLH-DSA since 28.3."
summary: "OTP 29 prefers hybrid key exchange for TLS and SSH connections to compatible peers."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "www.erlang.org"
statements:
  - url: "https://www.erlang.org/blog/highlights-otp-29/"
    title: "Erlang/OTP 29 Highlights - Erlang/OTP"
    publisher: "Erlang/OTP"
    published: null
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "For both the ssl and ssh applications, by default the most preferred key exchange algorithm is now a hybrid quantum-resistant algorithm combining ML-KEM-768 with X25519."
  - url: "https://www.erlang.org/doc/apps/ssl/notes.html"
    title: "Erlang SSL release notes"
    published: null
    accessed: "2026-12-03"
    quote: "The post-quantum hybrid algorithm x25519mlkem768 is now the most preferred key exchange group in the default configuration."
    publisher: "Erlang/OTP"
    kind: "release-notes"
headline_scope: tls
scope_sources:
  - url: https://www.erlang.org/blog/highlights-otp-29/
    title: Erlang/OTP 29 Highlights
    published: null
    accessed: 2026-12-03
    quote: by default the most preferred key exchange algorithm is now a hybrid quantum-resistant algorithm combining ML-KEM-768 with X25519.
    id: key-exchange-1
  - url: https://www.erlang.org/downloads/29
    title: Erlang/OTP 29 release
    published: null
    accessed: 2026-12-03
    quote: ML-DSA and SLH-DSA the most preferred signature algorithms where such a certificate is configured.
    id: signatures-1
  - url: https://github.com/erlang/otp/releases/tag/OTP-29.2
    title: Erlang/OTP 29.2 release notes
    published: null
    accessed: 2026-12-09
    quote: The two methods are enabled by default and placed last in the key exchange list
    id: ssh-29-2-key-exchange
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/erlang/otp/OTP-29.0/lib/ssl/src/ssl.erl"
    title: "Erlang/OTP 29 TLS credential selection"
    published: null
    accessed: "2026-12-28"
    quote: "`{certs_keys, CertsKeys}`** - At least one certificate and key pair."
  - id: "signatures-setup-2"
    url: "https://raw.githubusercontent.com/erlang/otp/OTP-28.3/lib/ssl/src/ssl.erl"
    title: "Erlang/OTP 28.3 TLS signature scheme availability"
    published: null
    accessed: "2026-12-28"
    quote: "Supported in TLS-1.3 only. ML-DSA since 28.1, SLH-DSA since 28.3."
scopes:
  - id: tls
    label: OTP 29 TLS through ssl
    operation: tls
    plane: data
    applies_when: OTP 29 using the stock TLS group list with a compatible peer and a matching certificate for any PQ signature scheme.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: Use a crypto backend that supports the hybrid group. OTP can negotiate a classical exchange with an older peer.
        basis: primary
        since_version: "29.0"
        algorithm: ML-KEM-768 + X25519
        source_refs:
          - key-exchange-1
      - role: client
        capability: signatures
        status: pq-opt-in
        note: For TLS 1.3, configure a certificate and matching key for ML-DSA from OTP 28.1 or SLH-DSA from OTP 28.3. The peer must support the chosen scheme.
        basis: primary
        since_version: "28.1"
        algorithm: ML-DSA or SLH-DSA (TLS)
        source_refs:
          - signatures-1
          - signatures-setup
          - signatures-setup-2
      - role: server
        capability: key_exchange
        status: pq-default
        note: Use a crypto backend that supports the hybrid group. OTP can negotiate a classical exchange with an older peer.
        basis: primary
        since_version: "29.0"
        algorithm: ML-KEM-768 + X25519
        source_refs:
          - key-exchange-1
      - role: server
        capability: signatures
        status: pq-opt-in
        note: For TLS 1.3, configure a certificate and matching key for ML-DSA from OTP 28.1 or SLH-DSA from OTP 28.3. The peer must support the chosen scheme.
        basis: primary
        since_version: "28.1"
        algorithm: ML-DSA or SLH-DSA (TLS)
        source_refs:
          - signatures-1
          - signatures-setup
          - signatures-setup-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: otp-ssh
    label: OTP 29 SSH transport
    operation: ssh
    plane: data
    applies_when: OTP 29 stock SSH key exchange with an ML-KEM-capable crypto backend and a peer that negotiates a supported hybrid.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - ssh-29-2-key-exchange
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: A crypto backend with ML-KEM support is required. OTP 29.0 prefers ML-KEM-768 with X25519. OTP 29.2 also offers mlkem768nistp256-sha256 and mlkem1024nistp384-sha384 by default at the end of the SSH key exchange list. The negotiated group depends on the peer.
        basis: primary
        since_version: "29.0"
        algorithm: ML-KEM-768 + X25519
        source_refs:
          - key-exchange-1
          - ssh-29-2-key-exchange
      - role: server
        capability: key_exchange
        status: pq-default
        note: A crypto backend with ML-KEM support is required. OTP 29.0 prefers ML-KEM-768 with X25519. OTP 29.2 also offers mlkem768nistp256-sha256 and mlkem1024nistp384-sha384 by default at the end of the SSH key exchange list. The negotiated group depends on the peer.
        basis: primary
        since_version: "29.0"
        algorithm: ML-KEM-768 + X25519
        source_refs:
          - key-exchange-1
          - ssh-29-2-key-exchange
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

OTP 29 prefers hybrid key exchange for TLS and SSH connections to compatible peers.

## Official statements

- [Erlang/OTP 29 Highlights - Erlang/OTP](<https://www.erlang.org/blog/highlights-otp-29/>) · read 2026-12-03
- [Erlang SSL release notes](<https://www.erlang.org/doc/apps/ssl/notes.html>) · read 2026-12-03
