---
schema_version: 3
description: Model Context Protocol SDK.
description_source: https://pypi.org/pypi/mcp/json
latest_known_version: 2.4.1
latest_known_version_source: https://pypi.org/pypi/mcp/json
latest_known_version_checked: 2026-12-23
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The MCP SDK supports network connections over streamable HTTP and server-sent events.
aliases: []
registry: pypi/mcp
id: mcp
name: mcp
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: "The Streamable HTTP client uses an httpx2.AsyncClient when no client is provided. Check the HTTP client and TLS configuration in use."
  sources:
    - url: https://raw.githubusercontent.com/modelcontextprotocol/python-sdk/v2.4.0/src/mcp/shared/_httpx_utils.py
      title: "MCP Python SDK 2.4.0 HTTP client factory"
      published: null
      accessed: "2026-12-21"
      quote: "return httpx2.AsyncClient(**kwargs)"
    - url: https://raw.githubusercontent.com/modelcontextprotocol/python-sdk/v2.4.0/src/mcp/client/streamable_http.py
      title: "MCP Python SDK 2.4.0 Streamable HTTP transport"
      published: null
      accessed: "2026-12-21"
      quote: "client = create_mcp_http_client()"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: "The Streamable HTTP client uses an httpx2.AsyncClient when no client is provided. Check the HTTP client and TLS configuration in use."
  sources:
    - url: https://raw.githubusercontent.com/modelcontextprotocol/python-sdk/v2.4.0/src/mcp/shared/_httpx_utils.py
      title: "MCP Python SDK 2.4.0 HTTP client factory"
      published: null
      accessed: "2026-12-21"
      quote: "return httpx2.AsyncClient(**kwargs)"
    - url: https://raw.githubusercontent.com/modelcontextprotocol/python-sdk/v2.4.0/src/mcp/client/streamable_http.py
      title: "MCP Python SDK 2.4.0 Streamable HTTP transport"
      published: null
      accessed: "2026-12-21"
      quote: "client = create_mcp_http_client()"
summary: The MCP SDK supports network connections over streamable HTTP and server-sent events.
last_verified: 2026-12-21
confidence: primary
upstream_url: https://github.com/modelcontextprotocol/python-sdk
dependencies:
  - target: pypi/anyio
    constraint: '>=4.10; python_version >= "3.14"'
    usage: possible
    source: https://pypi.org/pypi/mcp/2.4.1/json
    basis: declared
  - target: pypi/anyio
    constraint: '>=4.9; python_version < "3.14"'
    usage: possible
    source: https://pypi.org/pypi/mcp/2.4.1/json
    basis: declared
  - target: pypi/httpx2
    constraint: ">=2.10.0"
    usage: runtime
    source: https://pypi.org/pypi/mcp/2.4.1/json
    basis: declared
  - target: pypi/jsonschema
    constraint: ">=4.20.0"
    usage: runtime
    source: https://pypi.org/pypi/mcp/2.4.1/json
    basis: declared
  - target: pypi/mcp-types
    constraint: ==2.4.1
    usage: runtime
    source: https://pypi.org/pypi/mcp/2.4.1/json
    basis: declared
  - target: pypi/opentelemetry-api
    constraint: ">=1.28.0"
    usage: runtime
    source: https://pypi.org/pypi/mcp/2.4.1/json
    basis: declared
  - target: pypi/pydantic
    constraint: '>=2.12.0; python_version < "3.15"'
    usage: possible
    source: https://pypi.org/pypi/mcp/2.4.1/json
    basis: declared
  - target: pypi/pydantic
    constraint: '>=2.14.0; python_version >= "3.15"'
    usage: possible
    source: https://pypi.org/pypi/mcp/2.4.1/json
    basis: declared
  - target: pypi/pyjwt
    constraint: "[crypto]>=2.10.1"
    usage: runtime
    source: https://pypi.org/pypi/mcp/2.4.1/json
    basis: declared
  - target: pypi/python-dotenv
    constraint: '>=1.0.0; extra == "cli"'
    usage: possible
    source: https://pypi.org/pypi/mcp/2.4.1/json
    basis: declared
  - target: pypi/python-multipart
    constraint: ">=0.0.9"
    usage: runtime
    source: https://pypi.org/pypi/mcp/2.4.1/json
    basis: declared
  - target: pypi/pywin32
    constraint: '>=311; sys_platform == "win32" and python_version < "3.15"'
    usage: possible
    source: https://pypi.org/pypi/mcp/2.4.1/json
    basis: declared
  - target: pypi/pywin32
    constraint: '>=312; sys_platform == "win32" and python_version >= "3.15"'
    usage: possible
    source: https://pypi.org/pypi/mcp/2.4.1/json
    basis: declared
  - target: pypi/pyyaml
    constraint: '>=6.0.2; extra == "skills"'
    usage: possible
    source: https://pypi.org/pypi/mcp/2.4.1/json
    basis: declared
  - target: pypi/rich
    constraint: '>=13.9.4; extra == "rich"'
    usage: possible
    source: https://pypi.org/pypi/mcp/2.4.1/json
    basis: declared
  - target: pypi/sse-starlette
    constraint: ">=3.0.0"
    usage: runtime
    source: https://pypi.org/pypi/mcp/2.4.1/json
    basis: declared
  - target: pypi/starlette
    constraint: '>=0.27; python_version < "3.14"'
    usage: possible
    source: https://pypi.org/pypi/mcp/2.4.1/json
    basis: declared
  - target: pypi/starlette
    constraint: '>=0.48.0; python_version >= "3.14"'
    usage: possible
    source: https://pypi.org/pypi/mcp/2.4.1/json
    basis: declared
  - target: pypi/typer
    constraint: '>=0.16.0; extra == "cli"'
    usage: possible
    source: https://pypi.org/pypi/mcp/2.4.1/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: ">=4.13.0"
    usage: runtime
    source: https://pypi.org/pypi/mcp/2.4.1/json
    basis: declared
  - target: pypi/typing-inspection
    constraint: ">=0.4.1"
    usage: runtime
    source: https://pypi.org/pypi/mcp/2.4.1/json
    basis: declared
  - target: pypi/uvicorn
    constraint: '>=0.31.1; sys_platform != "emscripten"'
    usage: possible
    source: https://pypi.org/pypi/mcp/2.4.1/json
    basis: declared
---

The MCP SDK supports network connections over streamable HTTP and server-sent events.
