---
schema_version: 3
description: MCP Types defines Python message models and validators for the Model Context Protocol.
description_source: https://pypi.org/pypi/mcp-types/2.4.1/json
latest_known_version: 2.4.1
latest_known_version_source: https://pypi.org/pypi/mcp-types/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: types-or-data-only
  reason: The package represents and validates protocol messages independently of the transport.
aliases: []
registry: pypi/mcp-types
id: mcp-types
name: MCP Types
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://pypi.org/pypi/mcp-types/2.4.1/json
      title: MCP Types 2.4.1 release description
      published: null
      accessed: 2026-12-28
      quote: The wire types for the [Model Context Protocol](https://modelcontextprotocol.io).
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://pypi.org/pypi/mcp-types/2.4.1/json
      title: MCP Types 2.4.1 release description
      published: null
      accessed: 2026-12-28
      quote: The wire types for the [Model Context Protocol](https://modelcontextprotocol.io).
summary: Message types and validators perform neither key exchange nor digital signing.
last_verified: 2026-12-29
confidence: primary
upstream_url: https://github.com/modelcontextprotocol/python-sdk
dependencies:
  - target: pypi/pydantic
    constraint: '>=2.12.0; python_version < "3.15"'
    usage: possible
    source: https://pypi.org/pypi/mcp-types/2.4.1/json
    basis: declared
  - target: pypi/pydantic
    constraint: '>=2.14.0; python_version >= "3.15"'
    usage: possible
    source: https://pypi.org/pypi/mcp-types/2.4.1/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: ">=4.13.0"
    usage: runtime
    source: https://pypi.org/pypi/mcp-types/2.4.1/json
    basis: declared
---

Message types and validators perform neither key exchange nor digital signing.

The full MCP SDK re-exports these types. Assess the client or server that sends the messages separately.
