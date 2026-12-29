---
schema_version: 3
description: Client library to download and publish models, datasets and other repos on the huggingface.co hub.
description_source: https://pypi.org/pypi/huggingface-hub/json
latest_known_version: 2.8.0
latest_known_version_source: https://pypi.org/pypi/huggingface-hub/json
latest_known_version_checked: 2026-12-18
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares requests, a networking dependency that can perform requests when used.
aliases: []
registry: pypi/huggingface-hub
id: huggingface-hub
name: huggingface-hub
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
  - target: pypi/authlib
    constraint: '>=1.8.0; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/authlib
    constraint: '>=1.8.0; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/authlib
    constraint: '>=1.8.0; extra == "oauth"'
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/authlib
    constraint: '>=1.8.0; extra == "testing"'
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/click
    constraint: <9.0.0,>=8.4.2
    usage: runtime
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/duckdb
    constraint: ; python_version < "3.15" and extra == "all"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/duckdb
    constraint: ; python_version < "3.15" and extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/duckdb
    constraint: ; python_version < "3.15" and extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/fastai
    constraint: '>=2.4; extra == "fastai"'
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/fastapi
    constraint: ; extra == "all"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/fastapi
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/fastapi
    constraint: ; extra == "oauth"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/fastapi
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/fastcore
    constraint: '>=1.3.27; extra == "fastai"'
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/filelock
    constraint: ">=3.10.0"
    usage: runtime
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/fsspec
    constraint: ">=2023.5.0"
    usage: runtime
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/gradio
    constraint: '>=5.0.0; extra == "gradio"'
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/hf-xet
    constraint: <2.0.0,>=1.8.0; extra == "hf-xet"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/hf-xet
    constraint: <2.0.0,>=1.8.0; platform_machine == "x86_64" or platform_machine == "amd64" or platform_machine == "AMD64" or platform_machine == "arm64" or platform_machine == "ARM64" or platform_machine == "aarch64"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/httpx2
    constraint: <3,>=2.0.0
    usage: runtime
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/itsdangerous
    constraint: ; extra == "all"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/itsdangerous
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/itsdangerous
    constraint: ; extra == "oauth"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/itsdangerous
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/jedi
    constraint: ; extra == "all"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/jedi
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/jedi
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/jinja2
    constraint: ; extra == "all"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/jinja2
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/jinja2
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/libcst
    constraint: '>=1.4.0; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/libcst
    constraint: '>=1.4.0; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/libcst
    constraint: '>=1.4.0; extra == "quality"'
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/mcp
    constraint: <2.0.0,>=1.9.4; extra == "mcp"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/mypy
    constraint: ==1.15.0; extra == "all"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/mypy
    constraint: ==1.15.0; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/mypy
    constraint: ==1.15.0; extra == "quality"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/numpy
    constraint: ; extra == "all"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/numpy
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/numpy
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/packaging
    constraint: ">=20.9"
    usage: runtime
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/pillow
    constraint: ; extra == "all"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/pillow
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/pillow
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: '>=8.4.2; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/pytest
    constraint: '>=8.4.2; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: '>=8.4.2; extra == "testing"'
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-asyncio
    constraint: ; extra == "all"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/pytest-asyncio
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-asyncio
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-cov
    constraint: ; extra == "all"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/pytest-cov
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-cov
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-env
    constraint: ; extra == "all"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/pytest-env
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-env
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-mock
    constraint: ; extra == "all"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/pytest-mock
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-mock
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-rerunfailures
    constraint: '>=16.2; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/pytest-rerunfailures
    constraint: '>=16.2; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-rerunfailures
    constraint: '>=16.2; extra == "testing"'
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-vcr
    constraint: ; extra == "all"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/pytest-vcr
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-vcr
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-xdist
    constraint: ; extra == "all"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/pytest-xdist
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-xdist
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/pyyaml
    constraint: ">=5.1"
    usage: runtime
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/requests
    constraint: ; extra == "gradio"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/ruff
    constraint: '>=0.9.0; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/ruff
    constraint: '>=0.9.0; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/ruff
    constraint: '>=0.9.0; extra == "quality"'
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/safetensors
    constraint: '[torch]; extra == "torch"'
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/soundfile
    constraint: ; extra == "all"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/soundfile
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/soundfile
    constraint: ; extra == "testing"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/tomli
    constraint: '>=1.1.0; python_version < "3.11"'
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/torch
    constraint: ; extra == "torch"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/tqdm
    constraint: ">=4.42.1"
    usage: runtime
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/ty
    constraint: ; extra == "all"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/ty
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/ty
    constraint: ; extra == "quality"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/types-pyyaml
    constraint: ; extra == "all"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/types-pyyaml
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/types-pyyaml
    constraint: ; extra == "typing"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/types-simplejson
    constraint: ; extra == "all"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/types-simplejson
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/types-simplejson
    constraint: ; extra == "typing"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/types-tqdm
    constraint: ; extra == "all"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/types-tqdm
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/types-tqdm
    constraint: ; extra == "typing"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/types-urllib3
    constraint: ; extra == "all"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/types-urllib3
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/types-urllib3
    constraint: ; extra == "typing"
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: ">=4.1.0"
    usage: runtime
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: '>=4.8.0; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: '>=4.8.0; extra == "dev"'
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
    phase: build
  - target: pypi/typing-extensions
    constraint: '>=4.8.0; extra == "typing"'
    usage: possible
    source: https://pypi.org/pypi/huggingface-hub/2.8.0/json
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/huggingface/huggingface_hub/main/src/huggingface_hub/utils/_http.py
    title: Hugging Face Hub HTTP client
    published: null
    accessed: 2026-12-10
    quote: httpx2.Client(
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: The manifest declares requests, a networking dependency that can perform requests when used.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        source_refs: []
      - role: client
        capability: signatures
        status: unknown
        source_refs: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: Hugging Face Hub HTTP client
    operation: tls
    plane: data
    applies_when: HTTPS requests using the default synchronous HTTP client.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: pypi/httpx2
        version_constraint: Provider used by the cited transport path
        applies_when: HTTPS requests using the default synchronous HTTP client.
        feature: Hugging Face Hub HTTP client
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: pypi/httpx2
        version_constraint: Provider used by the cited transport path
        applies_when: HTTPS requests using the default synchronous HTTP client.
        feature: Hugging Face Hub HTTP client
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

The manifest declares requests, a networking dependency that can perform requests when used.
