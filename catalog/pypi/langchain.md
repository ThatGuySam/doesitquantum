---
schema_version: 3
description: LangChain provides a Python framework for building applications and agents around language models.
description_source: https://pypi.org/pypi/langchain/1.7.1/json
latest_known_version: 1.7.1
latest_known_version_source: https://pypi.org/pypi/langchain/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The chat model API can invoke hosted models through provider integration packages.
aliases: []
registry: pypi/langchain
id: langchain
name: LangChain
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The installed provider package and model endpoint determine the key exchange for hosted requests.
  sources:
    - url: https://raw.githubusercontent.com/langchain-ai/langchain/langchain==1.7.1/libs/langchain_v1/langchain/chat_models/base.py
      title: LangChain 1.7.1 langchain/chat_models/base.py
      published: null
      accessed: 2026-12-29
      quote: |-
        Requires the integration package for the chosen model provider to
                be installed.
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The selected endpoint and provider client determine which certificate signatures the connection uses.
  sources:
    - url: https://raw.githubusercontent.com/langchain-ai/langchain/langchain==1.7.1/libs/langchain_v1/langchain/chat_models/base.py
      title: LangChain 1.7.1 langchain/chat_models/base.py
      published: null
      accessed: 2026-12-29
      quote: |-
        Requires the integration package for the chosen model provider to
                be installed.
summary: Hosted model calls use provider integrations. The transport, key exchange and certificate signatures vary by provider.
last_verified: 2026-12-29
confidence: unverified
upstream_url: https://github.com/langchain-ai/langchain
dependencies:
  - target: pypi/fastmcp
    constraint: '>=4.0.11; extra == "mcp"'
    usage: possible
    source: https://pypi.org/pypi/langchain/1.7.1/json
    basis: declared
  - target: pypi/langchain-anthropic
    constraint: ; extra == "anthropic"
    usage: possible
    source: https://pypi.org/pypi/langchain/1.7.1/json
    basis: declared
  - target: pypi/langchain-aws
    constraint: ; extra == "aws"
    usage: possible
    source: https://pypi.org/pypi/langchain/1.7.1/json
    basis: declared
  - target: pypi/langchain-azure-ai
    constraint: ; extra == "azure-ai"
    usage: possible
    source: https://pypi.org/pypi/langchain/1.7.1/json
    basis: declared
  - target: pypi/langchain-baseten
    constraint: '>=0.2.0; extra == "baseten"'
    usage: possible
    source: https://pypi.org/pypi/langchain/1.7.1/json
    basis: declared
  - target: pypi/langchain-community
    constraint: ; extra == "community"
    usage: possible
    source: https://pypi.org/pypi/langchain/1.7.1/json
    basis: declared
  - target: pypi/langchain-core
    constraint: <2.0.0,>=1.9.4
    usage: runtime
    source: https://pypi.org/pypi/langchain/1.7.1/json
    basis: declared
  - target: pypi/langchain-deepseek
    constraint: ; extra == "deepseek"
    usage: possible
    source: https://pypi.org/pypi/langchain/1.7.1/json
    basis: declared
  - target: pypi/langchain-fireworks
    constraint: ; extra == "fireworks"
    usage: possible
    source: https://pypi.org/pypi/langchain/1.7.1/json
    basis: declared
  - target: pypi/langchain-google-genai
    constraint: ; extra == "google-genai"
    usage: possible
    source: https://pypi.org/pypi/langchain/1.7.1/json
    basis: declared
  - target: pypi/langchain-google-vertexai
    constraint: ; extra == "google-vertexai"
    usage: possible
    source: https://pypi.org/pypi/langchain/1.7.1/json
    basis: declared
  - target: pypi/langchain-groq
    constraint: ; extra == "groq"
    usage: possible
    source: https://pypi.org/pypi/langchain/1.7.1/json
    basis: declared
  - target: pypi/langchain-huggingface
    constraint: ; extra == "huggingface"
    usage: possible
    source: https://pypi.org/pypi/langchain/1.7.1/json
    basis: declared
  - target: pypi/langchain-meta
    constraint: ; extra == "meta"
    usage: possible
    source: https://pypi.org/pypi/langchain/1.7.1/json
    basis: declared
  - target: pypi/langchain-mistralai
    constraint: ; extra == "mistralai"
    usage: possible
    source: https://pypi.org/pypi/langchain/1.7.1/json
    basis: declared
  - target: pypi/langchain-ollama
    constraint: ; extra == "ollama"
    usage: possible
    source: https://pypi.org/pypi/langchain/1.7.1/json
    basis: declared
  - target: pypi/langchain-openai
    constraint: ; extra == "openai"
    usage: possible
    source: https://pypi.org/pypi/langchain/1.7.1/json
    basis: declared
  - target: pypi/langchain-perplexity
    constraint: ; extra == "perplexity"
    usage: possible
    source: https://pypi.org/pypi/langchain/1.7.1/json
    basis: declared
  - target: pypi/langchain-together
    constraint: ; extra == "together"
    usage: possible
    source: https://pypi.org/pypi/langchain/1.7.1/json
    basis: declared
  - target: pypi/langchain-xai
    constraint: ; extra == "xai"
    usage: possible
    source: https://pypi.org/pypi/langchain/1.7.1/json
    basis: declared
  - target: pypi/langgraph
    constraint: <1.4.0,>=1.3.2
    usage: runtime
    source: https://pypi.org/pypi/langchain/1.7.1/json
    basis: declared
  - target: pypi/pydantic
    constraint: ">=2.7.4"
    usage: runtime
    source: https://pypi.org/pypi/langchain/1.7.1/json
    basis: declared
---

Hosted model calls use provider integrations. The transport, key exchange and certificate signatures vary by provider.

This entry covers the chat model initialization API. Local model integrations can follow a different path.
