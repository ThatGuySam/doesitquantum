---
schema_version: 3
description: GenAI Python SDK.
description_source: https://pypi.org/pypi/google-genai/json
latest_known_version: 3.11.1
latest_known_version_source: https://pypi.org/pypi/google-genai/json
latest_known_version_checked: 2026-12-17
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares requests, a networking dependency that can perform requests when used.
aliases: []
registry: pypi/google-genai
id: google-genai
name: google-genai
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
summary: The manifest declares requests, a networking dependency that can perform requests when used.
last_verified: 2026-12-09
confidence: unverified
dependencies:
  - target: pypi/aiohttp
    constraint: <4.0.0,>=3.10.11; extra == "aiohttp"
    usage: possible
    source: https://pypi.org/pypi/google-genai/3.11.1/json
    basis: declared
  - target: pypi/anyio
    constraint: <5.0.0,>=4.8.0
    usage: runtime
    source: https://pypi.org/pypi/google-genai/3.11.1/json
    basis: declared
  - target: pypi/distro
    constraint: <2,>=1.7.0
    usage: runtime
    source: https://pypi.org/pypi/google-genai/3.11.1/json
    basis: declared
  - target: pypi/google-auth
    constraint: "[requests]<3.0.0,>=2.56.0"
    usage: runtime
    source: https://pypi.org/pypi/google-genai/3.11.1/json
    basis: declared
  - target: pypi/httpx
    constraint: <1.0.0,>=0.28.1; extra == "httpx"
    usage: possible
    source: https://pypi.org/pypi/google-genai/3.11.1/json
    basis: declared
  - target: pypi/httpx2
    constraint: <3.0.0,>=2.0.0
    usage: runtime
    source: https://pypi.org/pypi/google-genai/3.11.1/json
    basis: declared
  - target: pypi/pillow
    constraint: ; extra == "local-tokenizer-transformers"
    usage: possible
    source: https://pypi.org/pypi/google-genai/3.11.1/json
    basis: declared
  - target: pypi/pillow
    constraint: ; extra == "pillow"
    usage: possible
    source: https://pypi.org/pypi/google-genai/3.11.1/json
    basis: declared
  - target: pypi/protobuf
    constraint: ; extra == "local-tokenizer"
    usage: possible
    source: https://pypi.org/pypi/google-genai/3.11.1/json
    basis: declared
  - target: pypi/protobuf
    constraint: ; extra == "local-tokenizer-transformers"
    usage: possible
    source: https://pypi.org/pypi/google-genai/3.11.1/json
    basis: declared
  - target: pypi/pydantic
    constraint: <3.0.0,>=2.12.5
    usage: runtime
    source: https://pypi.org/pypi/google-genai/3.11.1/json
    basis: declared
  - target: pypi/pyopenssl
    constraint: ; extra == "pyopenssl"
    usage: possible
    source: https://pypi.org/pypi/google-genai/3.11.1/json
    basis: declared
  - target: pypi/requests
    constraint: <3.0.0,>=2.28.1
    usage: runtime
    source: https://pypi.org/pypi/google-genai/3.11.1/json
    basis: declared
  - target: pypi/sentencepiece
    constraint: '>=0.2.0; extra == "local-tokenizer"'
    usage: possible
    source: https://pypi.org/pypi/google-genai/3.11.1/json
    basis: declared
  - target: pypi/sentencepiece
    constraint: '>=0.2.0; extra == "local-tokenizer-transformers"'
    usage: possible
    source: https://pypi.org/pypi/google-genai/3.11.1/json
    basis: declared
  - target: pypi/sniffio
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/google-genai/3.11.1/json
    basis: declared
  - target: pypi/tenacity
    constraint: <9.2.0,>=8.2.3
    usage: runtime
    source: https://pypi.org/pypi/google-genai/3.11.1/json
    basis: declared
  - target: pypi/torch
    constraint: ; extra == "local-tokenizer-transformers"
    usage: possible
    source: https://pypi.org/pypi/google-genai/3.11.1/json
    basis: declared
  - target: pypi/torchvision
    constraint: ; extra == "local-tokenizer-transformers"
    usage: possible
    source: https://pypi.org/pypi/google-genai/3.11.1/json
    basis: declared
  - target: pypi/transformers
    constraint: ; extra == "local-tokenizer-transformers"
    usage: possible
    source: https://pypi.org/pypi/google-genai/3.11.1/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: <5.0.0,>=4.14.0
    usage: runtime
    source: https://pypi.org/pypi/google-genai/3.11.1/json
    basis: declared
  - target: pypi/websockets
    constraint: <18.0,>=13.0.0
    usage: runtime
    source: https://pypi.org/pypi/google-genai/3.11.1/json
    basis: declared
---

The manifest declares requests, a networking dependency that can perform requests when used.
