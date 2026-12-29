---
schema_version: 3
description: asyncpg connects Python asyncio applications to PostgreSQL databases.
description_source: https://pypi.org/pypi/asyncpg/0.32.0/json
latest_known_version: 0.32.0
latest_known_version_source: https://pypi.org/pypi/asyncpg/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The driver can negotiate TLS when opening a PostgreSQL connection.
aliases: []
registry: pypi/asyncpg
id: asyncpg
name: asyncpg
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The client and PostgreSQL server determine the negotiated group when TLS is used.
  sources:
    - url: https://raw.githubusercontent.com/MagicStack/asyncpg/v0.32.0/asyncpg/connection.py
      title: asyncpg 0.32.0 asyncpg/connection.py
      published: null
      accessed: 2026-12-29
      quote: |-
        The default is ``'prefer'``: try an SSL connection and fallback to
                non-SSL connection if that fails.
    - url: https://raw.githubusercontent.com/MagicStack/asyncpg/v0.32.0/asyncpg/connection.py
      title: asyncpg 0.32.0 asyncpg/connection.py
      published: null
      accessed: 2026-12-29
      quote: |-
        Pass ``True`` or an `ssl.SSLContext <SSLContext_>`_ instance to
                require an SSL connection.
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Server certificate verification depends on the SSL mode and the certificate chain.
  sources:
    - url: https://raw.githubusercontent.com/MagicStack/asyncpg/v0.32.0/asyncpg/connection.py
      title: asyncpg 0.32.0 asyncpg/connection.py
      published: null
      accessed: 2026-12-29
      quote: |-
        The default is ``'prefer'``: try an SSL connection and fallback to
                non-SSL connection if that fails.
    - url: https://raw.githubusercontent.com/MagicStack/asyncpg/v0.32.0/asyncpg/connection.py
      title: asyncpg 0.32.0 asyncpg/connection.py
      published: null
      accessed: 2026-12-29
      quote: |-
        Pass ``True`` or an `ssl.SSLContext <SSLContext_>`_ instance to
                require an SSL connection.
summary: The driver prefers TLS and can fall back to a plaintext connection. The key exchange and certificate signatures remain unknown.
last_verified: 2026-12-29
confidence: unverified
upstream_url: https://github.com/MagicStack/asyncpg
dependencies:
  - target: pypi/async-timeout
    constraint: '>=4.0.3; python_version < "3.11.0"'
    usage: possible
    source: https://pypi.org/pypi/asyncpg/0.32.0/json
    basis: declared
  - target: pypi/gssapi
    constraint: ; platform_system != "Windows" and extra == "gssauth"
    usage: possible
    source: https://pypi.org/pypi/asyncpg/0.32.0/json
    basis: declared
  - target: pypi/sspilib
    constraint: ; platform_system == "Windows" and extra == "gssauth"
    usage: possible
    source: https://pypi.org/pypi/asyncpg/0.32.0/json
    basis: declared
---

The driver prefers TLS and can fall back to a plaintext connection. The key exchange and certificate signatures remain unknown.

The connection settings also accept a Python SSL context. This assessment covers the connection to PostgreSQL.
