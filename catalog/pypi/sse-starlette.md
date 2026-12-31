---
schema_version: 3
description: SSE plugin for Starlette.
description_source: https://pypi.org/pypi/sse-starlette/json
latest_known_version: 5.0.1
latest_known_version_source: https://pypi.org/pypi/sse-starlette/json
latest_known_version_checked: 2026-12-31
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The package serves event streams through Starlette and an ASGI server.
aliases: []
registry: pypi/sse-starlette
id: sse-starlette
name: sse-starlette
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: "EventSourceResponse passes messages to the ASGI server. The server’s TLS configuration remains unverified."
  sources:
    - url: https://raw.githubusercontent.com/sysid/sse-starlette/v5.0.1/sse_starlette/sse.py
      title: sse-starlette 5.0.1 response entry point
      published: null
      accessed: 2026-12-31
      quote: "Entrypoint for Starlette's ASGI contract."
    - url: https://raw.githubusercontent.com/sysid/sse-starlette/v5.0.1/sse_starlette/sse.py
      title: sse-starlette 5.0.1 response delivery
      published: null
      accessed: 2026-12-31
      quote: "Send one ASGI message, applying the response's per-send timeout."
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The package serves event streams through Starlette and an ASGI server.
last_verified: 2026-12-31
confidence: primary
upstream_url: https://github.com/sysid/sse-starlette
dependencies:
  - target: pypi/aiosqlite
    constraint: '>=0.21.0; extra == "examples-db"'
    usage: possible
    source: https://pypi.org/pypi/sse-starlette/5.0.1/json
    basis: declared
  - target: pypi/anyio
    constraint: ">=4.7.0"
    usage: runtime
    source: https://pypi.org/pypi/sse-starlette/5.0.1/json
    basis: declared
  - target: pypi/daphne
    constraint: '>=4.2.0; extra == "daphne"'
    usage: possible
    source: https://pypi.org/pypi/sse-starlette/5.0.1/json
    basis: declared
  - target: pypi/fastapi
    constraint: '>=0.115.12; extra == "examples"'
    usage: possible
    source: https://pypi.org/pypi/sse-starlette/5.0.1/json
    basis: declared
  - target: pypi/granian
    constraint: '>=2.3.1; extra == "granian"'
    usage: possible
    source: https://pypi.org/pypi/sse-starlette/5.0.1/json
    basis: declared
  - target: pypi/pydantic
    constraint: '>=2; extra == "examples"'
    usage: possible
    source: https://pypi.org/pypi/sse-starlette/5.0.1/json
    basis: declared
  - target: pypi/sqlalchemy
    constraint: '[asyncio]>=2.0.41; extra == "examples-db"'
    usage: possible
    source: https://pypi.org/pypi/sse-starlette/5.0.1/json
    basis: declared
  - target: pypi/starlette
    constraint: ">=0.49.1"
    usage: runtime
    source: https://pypi.org/pypi/sse-starlette/5.0.1/json
    basis: declared
  - target: pypi/uvicorn
    constraint: '>=0.34.0; extra == "examples"'
    usage: possible
    source: https://pypi.org/pypi/sse-starlette/5.0.1/json
    basis: declared
  - target: pypi/uvicorn
    constraint: '>=0.34.0; extra == "uvicorn"'
    usage: possible
    source: https://pypi.org/pypi/sse-starlette/5.0.1/json
    basis: declared
---

The package serves event streams through Starlette and an ASGI server.
