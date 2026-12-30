---
schema_version: 3
description: Snowflake DB driver for Python.
description_source: https://pypi.org/pypi/snowflake-connector-python/json
latest_known_version: 5.4.0
latest_known_version_source: https://pypi.org/pypi/snowflake-connector-python/json
latest_known_version_checked: 2026-12-13
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/snowflake-connector-python
id: "snowflake-connector-python"
name: "snowflake-connector-python"
kind: "package"
ecosystem: "pypi"
vendor: "snowflakedb"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  requires:
    - setting
  status: pq-opt-in
  since_version: 5.3.0
  algorithm: X25519MLKEM768
  note: Set tls_prefer_post_quantum=True in 5.3.0 or later to put X25519MLKEM768 first. The default sends a classical X25519 key share first. The server must support the hybrid and can choose its own preference.
  sources:
    - id: search-key-exchange-1
      url: https://docs.snowflake.com/en/developer-guide/python-connector/python-connector-connect
      title: Snowflake Python connector, TLS key exchange group
      published: null
      accessed: 2026-12-11
      quote: Set tls_prefer_post_quantum=True to list the post-quantum X25519MLKEM768 group first.
    - id: search-key-exchange-2
      url: https://docs.snowflake.com/en/developer-guide/python-connector/python-connector-connect
      title: Snowflake Python connector, TLS key exchange group
      published: null
      accessed: 2026-12-11
      quote: By default, the connector sends a classical key share (X25519) first
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Snowflake documents RSA and EC private keys for optional application authentication. That operation is separate from TLS. A connector TLS signature policy and the peer's certificate or signature scheme are still needed.
  sources:
    - id: search-signatures-1
      url: https://docs.snowflake.com/en/developer-guide/python-connector/python-connector-connect
      title: Snowflake Python connector, key pair authentication
      published: null
      accessed: 2026-12-11
      quote: an RSAPrivateKey, or an EllipticCurvePrivateKey.
summary: Snowflake Connector 5.3.0 can prefer hybrid TLS key exchange when configured. TLS signatures depend on the peer and TLS provider.
last_verified: 2026-12-11
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pypi.org/pypi/snowflake-connector-python/json
    title: PyPI publisher metadata for snowflake-connector-python
    published: null
    accessed: '2026-12-03'
    quote: Snowflake DB driver for Python
    id: key-exchange-1
  - url: https://pypi.org/pypi/snowflake-connector-python/json
    title: PyPI publisher metadata for snowflake-connector-python
    published: null
    accessed: '2026-12-03'
    quote: Snowflake DB driver for Python
    id: signatures-1
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: Check vendored HTTP transport and Python ssl for the effective algorithms.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        source_refs:
          - search-key-exchange-1
          - search-key-exchange-2
        note: Set tls_prefer_post_quantum=True in 5.3.0 or later to put X25519MLKEM768 first. The default sends a classical X25519 key share first. The server must support the hybrid and can choose its own preference.
        status: pq-opt-in
        basis: primary
        algorithm: X25519MLKEM768
        since_version: 5.3.0
      - role: client
        capability: signatures
        source_refs:
          - search-signatures-1
        note: Snowflake documents RSA and EC private keys for optional application authentication. That operation is separate from TLS. A connector TLS signature policy and the peer's certificate or signature scheme are still needed.
        status: unknown
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: pypi/brotli
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
    phase: build
  - target: pypi/cryptography
    constraint: ">=46.0.5"
    usage: runtime
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
  - target: pypi/gevent
    constraint: '>=25.9.1; python_version < "3.14" and extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
    phase: build
  - target: pypi/hatchling
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
    phase: build
  - target: pypi/hypothesis
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
    phase: build
  - target: pypi/mypy
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
    phase: build
  - target: pypi/mypy-protobuf
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
    phase: build
  - target: pypi/numpy
    constraint: '>=1.23.0; python_version < "3.12" and extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
    phase: build
  - target: pypi/numpy
    constraint: '>=1.26.0; (python_version >= "3.12" and python_version < "3.13") and extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
    phase: build
  - target: pypi/numpy
    constraint: '>=2.1.0; python_version >= "3.13" and extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
    phase: build
  - target: pypi/pandas
    constraint: '>=1.0.0; python_version < "3.13" and extra == "pandas"'
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
  - target: pypi/pandas
    constraint: '>=2.1.2; (python_version >= "3.13" and python_version < "3.15") and extra == "pandas"'
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
  - target: pypi/pandas
    constraint: '>=3.0.0; python_version >= "3.15" and extra == "pandas"'
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
  - target: pypi/protobuf
    constraint: <7,>=6.32.1
    usage: runtime
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
  - target: pypi/pyarrow
    constraint: '>=14.0.1; extra == "pandas"'
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
  - target: pypi/pyarrow
    constraint: '>=14.0.1; extra == "pyarrow"'
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
  - target: pypi/pytest
    constraint: '>=8; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-cov
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-json-report
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-randomly
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-rerunfailures
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-split
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-timeout
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-xdist
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
    phase: build
  - target: pypi/pytz
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
  - target: pypi/requests
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
    phase: build
  - target: pypi/ruff
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
    phase: build
  - target: pypi/tomlkit
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
    phase: build
  - target: pypi/tomlkit
    constraint: ">=0.13"
    usage: runtime
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
  - target: pypi/types-protobuf
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
    phase: build
  - target: pypi/types-pytz
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
    phase: build
  - target: pypi/tzdata
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
    phase: build
  - target: pypi/zstandard
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/snowflake-connector-python/5.4.0/json
    basis: declared
    phase: build
---

Snowflake Connector 5.3.0 can prefer hybrid TLS key exchange when configured. TLS signatures depend on the peer and TLS provider.
