---
schema_version: 3
description: LangChain Core supplies Python interfaces and utilities for language model applications.
description_source: https://pypi.org/pypi/langchain-core/1.9.7/json
latest_known_version: 1.9.7
latest_known_version_source: https://pypi.org/pypi/langchain-core/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The graph renderer can call a remote Mermaid rendering API.
aliases: []
registry: pypi/langchain-core
id: langchain-core
name: LangChain Core
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The rendering endpoint and the HTTP client determine the negotiated group for HTTPS requests.
  sources:
    - url: https://raw.githubusercontent.com/langchain-ai/langchain/langchain-core==1.9.7/libs/core/langchain_core/runnables/graph_mermaid.py
      title: LangChain Core 1.9.7 langchain_core/runnables/graph_mermaid.py
      published: null
      accessed: 2026-12-29
      quote: Renders Mermaid graph using the Mermaid.INK API.
    - url: https://raw.githubusercontent.com/langchain-ai/langchain/langchain-core==1.9.7/libs/core/langchain_core/runnables/graph_mermaid.py
      title: LangChain Core 1.9.7 langchain_core/runnables/graph_mermaid.py
      published: null
      accessed: 2026-12-29
      quote: base_url = base_url if base_url is not None else "https://mermaid.ink"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The rendering service’s certificate chain determines its server authentication signatures.
  sources:
    - url: https://raw.githubusercontent.com/langchain-ai/langchain/langchain-core==1.9.7/libs/core/langchain_core/runnables/graph_mermaid.py
      title: LangChain Core 1.9.7 langchain_core/runnables/graph_mermaid.py
      published: null
      accessed: 2026-12-29
      quote: Renders Mermaid graph using the Mermaid.INK API.
    - url: https://raw.githubusercontent.com/langchain-ai/langchain/langchain-core==1.9.7/libs/core/langchain_core/runnables/graph_mermaid.py
      title: LangChain Core 1.9.7 langchain_core/runnables/graph_mermaid.py
      published: null
      accessed: 2026-12-29
      quote: base_url = base_url if base_url is not None else "https://mermaid.ink"
summary: Graph rendering can call a remote API. Key exchange and certificate signatures for that request remain unknown.
last_verified: 2026-12-29
confidence: unverified
upstream_url: https://github.com/langchain-ai/langchain
dependencies:
  - target: pypi/certifi
    constraint: ">=2026.10.19"
    usage: runtime
    source: https://pypi.org/pypi/langchain-core/1.9.7/json
    basis: declared
  - target: pypi/httpx
    constraint: ">=0.23.0"
    usage: runtime
    source: https://pypi.org/pypi/langchain-core/1.9.7/json
    basis: declared
  - target: pypi/jsonpatch
    constraint: ">=1.33.0"
    usage: runtime
    source: https://pypi.org/pypi/langchain-core/1.9.7/json
    basis: declared
  - target: pypi/jsonpointer
    constraint: ">=1.9"
    usage: runtime
    source: https://pypi.org/pypi/langchain-core/1.9.7/json
    basis: declared
  - target: pypi/langchain-protocol
    constraint: ">=0.0.22"
    usage: runtime
    source: https://pypi.org/pypi/langchain-core/1.9.7/json
    basis: declared
  - target: pypi/langsmith
    constraint: <1.0.0,>=0.16.12
    usage: runtime
    source: https://pypi.org/pypi/langchain-core/1.9.7/json
    basis: declared
  - target: pypi/packaging
    constraint: ">=23.2.0"
    usage: runtime
    source: https://pypi.org/pypi/langchain-core/1.9.7/json
    basis: declared
  - target: pypi/pydantic
    constraint: <3.0.0,>=2.7.4
    usage: runtime
    source: https://pypi.org/pypi/langchain-core/1.9.7/json
    basis: declared
  - target: pypi/pyyaml
    constraint: ">=5.3.0"
    usage: runtime
    source: https://pypi.org/pypi/langchain-core/1.9.7/json
    basis: declared
  - target: pypi/tenacity
    constraint: "!=8.4.0,>=8.1.0"
    usage: runtime
    source: https://pypi.org/pypi/langchain-core/1.9.7/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: ">=4.7.0"
    usage: runtime
    source: https://pypi.org/pypi/langchain-core/1.9.7/json
    basis: declared
  - target: pypi/uuid-utils
    constraint: ">=0.12.0"
    usage: runtime
    source: https://pypi.org/pypi/langchain-core/1.9.7/json
    basis: declared
---

Graph rendering can call a remote API. Key exchange and certificate signatures for that request remain unknown.

Applications can set the rendering API base URL. This assessment covers the remote rendering option and makes no claim about a particular model provider.
