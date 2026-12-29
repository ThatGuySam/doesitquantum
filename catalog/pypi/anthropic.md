---
schema_version: 3
description: The official Python library for the anthropic API.
description_source: https://pypi.org/pypi/anthropic/json
latest_known_version: 2.25.0
latest_known_version_source: https://pypi.org/pypi/anthropic/json
latest_known_version_checked: 2026-12-23
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares aiohttp, a networking dependency that can perform requests when used.
aliases: []
registry: pypi/anthropic
id: anthropic
name: anthropic
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The manifest declares aiohttp, a networking dependency that can perform requests when used.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/anthropics/anthropic-sdk-python
dependencies:
  - target: pypi/aiohttp
    constraint: <4,>=3.10.0; extra == "aiohttp"
    usage: possible
    source: https://pypi.org/pypi/anthropic/2.25.0/json
    basis: declared
  - target: pypi/anyio
    constraint: <5,>=4.1.0
    usage: runtime
    source: https://pypi.org/pypi/anthropic/2.25.0/json
    basis: declared
  - target: pypi/boto3
    constraint: <2,>=1.28.57; extra == "aws"
    usage: possible
    source: https://pypi.org/pypi/anthropic/2.25.0/json
    basis: declared
  - target: pypi/boto3
    constraint: <2,>=1.28.57; extra == "bedrock"
    usage: possible
    source: https://pypi.org/pypi/anthropic/2.25.0/json
    basis: declared
  - target: pypi/botocore
    constraint: <2,>=1.31.57; extra == "aws"
    usage: possible
    source: https://pypi.org/pypi/anthropic/2.25.0/json
    basis: declared
  - target: pypi/botocore
    constraint: <2,>=1.31.57; extra == "bedrock"
    usage: possible
    source: https://pypi.org/pypi/anthropic/2.25.0/json
    basis: declared
  - target: pypi/docstring-parser
    constraint: <1,>=0.15
    usage: runtime
    source: https://pypi.org/pypi/anthropic/2.25.0/json
    basis: declared
  - target: pypi/google-auth
    constraint: '[requests]<3,>=2; extra == "google-cloud"'
    usage: possible
    source: https://pypi.org/pypi/anthropic/2.25.0/json
    basis: declared
  - target: pypi/google-auth
    constraint: '[requests]<3,>=2; extra == "vertex"'
    usage: possible
    source: https://pypi.org/pypi/anthropic/2.25.0/json
    basis: declared
  - target: pypi/httpx2
    constraint: <3,>=2.0.0
    usage: runtime
    source: https://pypi.org/pypi/anthropic/2.25.0/json
    basis: declared
  - target: pypi/jiter
    constraint: <1,>=0.4.0
    usage: runtime
    source: https://pypi.org/pypi/anthropic/2.25.0/json
    basis: declared
  - target: pypi/mcp
    constraint: <3,>=1.0; python_version >= "3.10" and extra == "mcp"
    usage: possible
    source: https://pypi.org/pypi/anthropic/2.25.0/json
    basis: declared
  - target: pypi/opentelemetry-api
    constraint: <2,>=1.1.0
    usage: runtime
    source: https://pypi.org/pypi/anthropic/2.25.0/json
    basis: declared
  - target: pypi/pydantic
    constraint: <3,>=1.10.0
    usage: runtime
    source: https://pypi.org/pypi/anthropic/2.25.0/json
    basis: declared
  - target: pypi/sniffio
    constraint: <2,>=1
    usage: runtime
    source: https://pypi.org/pypi/anthropic/2.25.0/json
    basis: declared
  - target: pypi/standardwebhooks
    constraint: <2,>=1.0.1; extra == "webhooks"
    usage: possible
    source: https://pypi.org/pypi/anthropic/2.25.0/json
    basis: declared
  - target: pypi/truststore
    constraint: <1,>=0.10.5; sys_platform == "darwin" or sys_platform == "win32"
    usage: possible
    source: https://pypi.org/pypi/anthropic/2.25.0/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: <5,>=4.14
    usage: runtime
    source: https://pypi.org/pypi/anthropic/2.25.0/json
    basis: declared
---

The manifest declares aiohttp, a networking dependency that can perform requests when used.
