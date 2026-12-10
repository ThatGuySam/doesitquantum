---
schema_version: 3
description: DNS toolkit.
description_source: https://pypi.org/pypi/dnspython/json
latest_known_version: 2.9.2
latest_known_version_source: https://pypi.org/pypi/dnspython/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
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
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: pq-opt-in
  since_version: '2.9.0'
  algorithm: ML-DSA-44
  note: The optional DNSSEC signing and validation path supports ML-DSA-44 with cryptography installed.
  requires:
    - setting
  sources:
    - url: https://dnspython.readthedocs.io/en/stable/whatsnew.html
      title: dnspython 2.9.0 release notes
      published: null
      accessed: '2026-12-10'
      quote: DNSSEC now supports ML-DSA-44, a post-quantum signature algorithm.
    - url: https://dnspython.readthedocs.io/en/stable/installation.html
      title: dnspython installation and DNSSEC dependencies
      published: null
      accessed: '2026-12-10'
      quote: If cryptography is installed, then dnspython will be able to do low-level DNSSEC signature generation and validation.
summary: The package makes DNS queries over UDP, TCP, TLS, HTTPS and QUIC and supports DNSSEC.
last_verified: 2026-12-10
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
  - target: pypi/coverage
    constraint: '>=7.15; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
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
  - target: pypi/pytest
    constraint: '>=9.1; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
  - target: pypi/pytest-cov
    constraint: '>=7.1; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
  - target: pypi/quart-trio
    constraint: '>=0.12.0; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
  - target: pypi/ruff
    constraint: '>=0.16.0; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
  - target: pypi/sphinx
    constraint: '>=9.1.0; python_full_version >= "3.12" and extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
  - target: pypi/sphinx-rtd-theme
    constraint: '>=3.1.0; python_full_version >= "3.12" and extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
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
  - target: pypi/ty
    constraint: '>=0.0.85; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
  - target: pypi/wmi
    constraint: '>=1.5.1; sys_platform == "win32" and extra == "wmi"'
    usage: possible
    source: https://pypi.org/pypi/dnspython/2.9.2/json
    basis: declared
---

The package makes DNS queries over UDP, TCP, TLS, HTTPS and QUIC and supports DNSSEC.
