---
schema_version: 3
description: DNS toolkit.
description_source: https://pypi.org/pypi/dnspython/json
latest_known_version: 2.9.2
latest_known_version_source: https://pypi.org/pypi/dnspython/json
latest_known_version_checked: 2026-12-09
status_changed: '2026-12-29'
applicability:
  value: applicable
  reason_code: direct
  reason: The package makes DNS queries over UDP, TCP, TLS, HTTPS and QUIC and supports DNSSEC.
aliases: []
registry: pypi/dnspython
id: dnspython
name: dnspython
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: pq-opt-in
  algorithm: X25519MLKEM768
  since_version: null
  note: For DNS over TLS in dnspython 2.9.2, use CPython 3.15 with a compatible OpenSSL 3.5 or newer build. Call SSLContext.set_groups("X25519MLKEM768") and pass the context to dns.query.tls as ssl_context. Omit sock and supply server_hostname for hostname checks. The resolver must support this group in TLS 1.3.
  requires:
    - api-call
  sources:
    - id: dot-1
      url: https://raw.githubusercontent.com/rthalley/dnspython/v2.9.2/dns/query.py
      title: dnspython 2.9.2 DNS over TLS in dns.query
      published: null
      accessed: '2026-12-29'
      quote: Return the response obtained after sending a query via TLS.
    - id: dot-2
      url: https://raw.githubusercontent.com/rthalley/dnspython/v2.9.2/dns/query.py
      title: dnspython 2.9.2 DNS over TLS in dns.query
      published: null
      accessed: '2026-12-29'
      quote: ":param ssl_context: The SSL context to use when establishing the TLS\n        connection."
    - id: dot-3
      url: https://raw.githubusercontent.com/rthalley/dnspython/v2.9.2/dns/query.py
      title: dnspython 2.9.2 connected socket override
      published: null
      accessed: '2026-12-29'
      quote: ":param sock: The SSL socket to use.  If ``None`` (the default), a socket\n        is created.  If provided, must be a nonblocking connected SSL stream\n        socket; *where*, *port*, *source*, *source_port*, and *ssl_context*\n        are ignored."
    - id: dot-4
      url: https://raw.githubusercontent.com/rthalley/dnspython/v2.9.2/dns/query.py
      title: dnspython 2.9.2 certificate hostname checks
      published: null
      accessed: '2026-12-29'
      quote: ":param server_hostname: The hostname for server certificate validation,\n        or ``None``.  Required when *ssl_context* uses hostname checking."
    - id: dot-5
      url: https://raw.githubusercontent.com/rthalley/dnspython/v2.9.2/dns/query.py
      title: dnspython 2.9.2 DNS over TLS in dns.query
      published: null
      accessed: '2026-12-29'
      quote: "socket.SOCK_STREAM,\n        ssl_context=ssl_context,"
    - id: dot-6
      url: https://raw.githubusercontent.com/rthalley/dnspython/v2.9.2/dns/query.py
      title: dnspython 2.9.2 DNS over TLS in dns.query
      published: null
      accessed: '2026-12-29'
      quote: return ssl_context.wrap_socket(
    - id: dot-7
      url: https://raw.githubusercontent.com/rthalley/dnspython/v2.9.2/pyproject.toml
      title: dnspython 2.9.2 supported Python versions
      published: null
      accessed: '2026-12-29'
      quote: 'Programming Language :: Python :: 3.15'
    - id: dot-8
      url: https://raw.githubusercontent.com/python/cpython/v3.15.0/Doc/library/ssl.rst
      title: CPython 3.15.0 SSLContext.set_groups
      published: null
      accessed: '2026-12-29'
      quote: ".. method:: SSLContext.set_groups(groups, /)\n\n   Set the groups allowed for key agreement for sockets created with this\n   context."
    - id: dot-9
      url: https://raw.githubusercontent.com/python/cpython/v3.15.0/Modules/_ssl.c
      title: CPython 3.15.0 SSLContext group selection
      published: null
      accessed: '2026-12-29'
      quote: SSL_CTX_set1_groups_list(self->ctx, grouplist)
    - id: dot-10
      url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/doc/man3/SSL_CTX_set1_curves.pod
      title: OpenSSL 3.5.0 TLS group selection
      published: null
      accessed: '2026-12-29'
      quote: "OpenSSL 3.5 also introduces support for three I<hybrid> ECDH PQ key exchange\nTLS groups: B<X25519MLKEM768>"
signatures:
  status: pq-opt-in
  since_version: 2.9.0
  algorithm: ML-DSA-44
  note: Install the DNSSEC extra, which requires cryptography 50 or later in dnspython 2.9.2. The zone signer needs an ML-DSA-44 private key. Validation uses the corresponding public key. DNSSEC authenticates DNS data separately from TLS.
  requires:
    - client-upgrade-config
    - signing-key
  sources:
    - id: dnssec-1
      url: https://raw.githubusercontent.com/rthalley/dnspython/v2.9.2/doc/whatsnew.rst
      title: dnspython 2.9.0 DNSSEC release notes
      published: null
      accessed: '2026-12-29'
      quote: DNSSEC now supports ML-DSA-44, a post-quantum signature algorithm.
    - id: dnssec-2
      url: https://raw.githubusercontent.com/rthalley/dnspython/v2.9.2/pyproject.toml
      title: dnspython 2.9.2 DNSSEC extra
      published: null
      accessed: '2026-12-29'
      quote: dnssec = ["cryptography>=50"]
    - id: dnssec-3
      url: https://raw.githubusercontent.com/rthalley/dnspython/v2.9.2/dns/dnssecalgs/__init__.py
      title: dnspython 2.9.2 ML-DSA-44 DNSSEC registration
      published: null
      accessed: '2026-12-29'
      quote: '(Algorithm.MLDSA44, None): PrivateMLDSA44,'
    - id: dnssec-4
      url: https://raw.githubusercontent.com/rthalley/dnspython/v2.9.2/dns/dnssecalgs/mldsa.py
      title: dnspython 2.9.2 DNSSEC private and public keys
      published: null
      accessed: '2026-12-29'
      quote: "key_cls = mldsa.MLDSA44PrivateKey\n    public_cls = PublicMLDSA44"
    - id: dnssec-5
      url: https://raw.githubusercontent.com/rthalley/dnspython/v2.9.2/dns/dnssecalgs/mldsa.py
      title: dnspython 2.9.2 DNSSEC signing and verification
      published: null
      accessed: '2026-12-29'
      quote: "signature = self.key.sign(data)\n        if verify:\n            self.public_key().verify(signature, data)"
summary: dnspython can use hybrid key exchange for DNS over TLS with a configured Python SSL context. The optional DNSSEC code supports ML-DSA-44 signatures.
last_verified: '2026-12-29'
confidence: primary
upstream_url: https://github.com/rthalley/dnspython.git
dependencies:
  - target: pypi/aioquic
    constraint: '>=1.3.0; extra == "doq"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
  - target: pypi/black
    constraint: '>=26.5; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
    phase: build
  - target: pypi/coverage
    constraint: '>=7.15; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
    phase: build
  - target: pypi/cryptography
    constraint: '>=50; extra == "dnssec"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
  - target: pypi/h2
    constraint: '>=4.4; extra == "doh"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
  - target: pypi/httpcore2
    constraint: '>=2.13; extra == "doh"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
  - target: pypi/httpx2
    constraint: '>=2.13; extra == "doh"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
  - target: pypi/hypercorn
    constraint: '>=0.18.0; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
    phase: build
  - target: pypi/idna
    constraint: '>=3.20; extra == "idna"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
  - target: pypi/pyright
    constraint: '>=1.1.411; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: '>=9.1; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
    phase: build
  - target: pypi/pytest-cov
    constraint: '>=7.1; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
    phase: build
  - target: pypi/quart-trio
    constraint: '>=0.12.0; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
    phase: build
  - target: pypi/ruff
    constraint: '>=0.16.0; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
    phase: build
  - target: pypi/sphinx
    constraint: '>=9.1.0; python_full_version >= "3.12" and extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
    phase: build
  - target: pypi/sphinx-rtd-theme
    constraint: '>=3.1.0; python_full_version >= "3.12" and extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
    phase: build
  - target: pypi/trio
    constraint: '>=0.34; extra == "trio"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
  - target: pypi/trustme
    constraint: '>=1.2.1; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
    phase: build
  - target: pypi/ty
    constraint: '>=0.0.85; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
    phase: build
  - target: pypi/wmi
    constraint: '>=1.5.1; sys_platform == "win32" and extra == "wmi"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
headline_scope: dns-over-tls
scopes:
  - id: dns-over-tls
    label: DNS over TLS with a caller-supplied SSL context
    operation: tls
    plane: data
    roles:
      - client
    role_coverage: complete
    applies_when: The synchronous dns.query.tls client creates the socket in dnspython 2.9.2. Other transports and existing sockets are outside this check.
    role_source_refs:
      - dot-1
      - dot-2
      - dot-3
    claims:
      - role: client
        capability: key_exchange
        from_capability: key_exchange
        source_refs:
          - dot-1
          - dot-2
          - dot-3
          - dot-4
          - dot-5
          - dot-6
          - dot-7
          - dot-8
          - dot-9
          - dot-10
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: dnssec
    label: DNSSEC signing and validation
    operation: dnssec
    plane: data
    roles:
      - local
    role_coverage: complete
    applies_when: The application uses the DNSSEC extra for ML-DSA-44 zone data.
    role_source_refs:
      - dnssec-3
      - dnssec-4
      - dnssec-5
    claims:
      - role: local
        capability: signatures
        from_capability: signatures
        source_refs:
          - dnssec-1
          - dnssec-2
          - dnssec-3
          - dnssec-4
          - dnssec-5
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

dnspython can use hybrid key exchange for DNS over TLS with a configured Python SSL context. The optional DNSSEC code supports ML-DSA-44 signatures.
