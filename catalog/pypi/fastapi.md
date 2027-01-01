---
schema_version: 3
description: FastAPI is a Python framework for building web APIs.
description_source: https://pypi.org/pypi/fastapi/json
latest_known_version: 0.170.9
latest_known_version_source: https://pypi.org/pypi/fastapi/json
latest_known_version_checked: 2027-01-01
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: A documented dependency provides network or public-key operations.
aliases: []
registry: pypi/fastapi
dependencies:
  - target: pypi/annotated-doc
    constraint: ">=0.0.2"
    usage: runtime
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/anyio
    constraint: ">=4.1.0"
    usage: runtime
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/email-validator
    constraint: '>=2.0.0; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/email-validator
    constraint: '>=2.0.0; extra == "standard"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/email-validator
    constraint: '>=2.0.0; extra == "standard-no-fastapi-cloud-cli"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/fastapi-cli
    constraint: '[standard-no-fastapi-cloud-cli]>=0.0.32; extra == "standard-no-fastapi-cloud-cli"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/fastapi-cli
    constraint: '[standard]>=0.0.32; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/fastapi-cli
    constraint: '[standard]>=0.0.32; extra == "standard"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/fastar
    constraint: '>=0.9.0; extra == "standard"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/fastmcp-slim
    constraint: '[server]>=4.2.11; extra == "mcp"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/httpx
    constraint: <1.0.0,>=0.23.0; extra == "all"
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/httpx
    constraint: <1.0.0,>=0.23.0; extra == "standard"
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/httpx
    constraint: <1.0.0,>=0.23.0; extra == "standard-no-fastapi-cloud-cli"
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/httpx2
    constraint: '>=2.0.0; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/httpx2
    constraint: '>=2.0.0; extra == "standard"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/httpx2
    constraint: '>=2.0.0; extra == "standard-no-fastapi-cloud-cli"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/itsdangerous
    constraint: '>=1.1.0; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/jinja2
    constraint: '>=3.1.5; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/jinja2
    constraint: '>=3.1.5; extra == "standard"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/jinja2
    constraint: '>=3.1.5; extra == "standard-no-fastapi-cloud-cli"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/opentelemetry-api
    constraint: ">=1.44.0"
    usage: runtime
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/opentelemetry-exporter-otlp-proto-http
    constraint: '>=1.44.0; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/opentelemetry-exporter-otlp-proto-http
    constraint: '>=1.44.0; extra == "opentelemetry"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/opentelemetry-exporter-otlp-proto-http
    constraint: '>=1.44.0; extra == "standard"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/opentelemetry-exporter-otlp-proto-http
    constraint: '>=1.44.0; extra == "standard-no-fastapi-cloud-cli"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/opentelemetry-sdk
    constraint: '>=1.44.0; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/opentelemetry-sdk
    constraint: '>=1.44.0; extra == "opentelemetry"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/opentelemetry-sdk
    constraint: '>=1.44.0; extra == "standard"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/opentelemetry-sdk
    constraint: '>=1.44.0; extra == "standard-no-fastapi-cloud-cli"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/pydantic
    constraint: ">=2.9.0"
    usage: runtime
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/pydantic-extra-types
    constraint: '>=2.0.0; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/pydantic-extra-types
    constraint: '>=2.0.0; extra == "standard"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/pydantic-extra-types
    constraint: '>=2.0.0; extra == "standard-no-fastapi-cloud-cli"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/pydantic-settings
    constraint: '>=2.0.0; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/pydantic-settings
    constraint: '>=2.0.0; extra == "standard"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/pydantic-settings
    constraint: '>=2.0.0; extra == "standard-no-fastapi-cloud-cli"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/python-multipart
    constraint: '>=0.0.18; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/python-multipart
    constraint: '>=0.0.18; extra == "standard"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/python-multipart
    constraint: '>=0.0.18; extra == "standard-no-fastapi-cloud-cli"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/pyyaml
    constraint: '>=5.3.1; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/starlette
    constraint: ">=1.6.0"
    usage: runtime
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: ">=4.13.0"
    usage: runtime
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/typing-inspection
    constraint: ">=0.4.2"
    usage: runtime
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/uvicorn
    constraint: '[standard]>=0.12.0; extra == "all"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/uvicorn
    constraint: '[standard]>=0.12.0; extra == "standard"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
  - target: pypi/uvicorn
    constraint: '[standard]>=0.12.0; extra == "standard-no-fastapi-cloud-cli"'
    usage: possible
    source: https://pypi.org/pypi/fastapi/0.170.9/json
    basis: declared
id: "fastapi"
name: "fastapi"
kind: "package"
ecosystem: "pypi"
vendor: "fastapi"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/fastapi/json"
      title: "PyPI publisher metadata for fastapi"
      published: null
      accessed: "2026-12-03"
      quote: "FastAPI framework, high performance, easy to learn, fast to code, ready for production"
    - url: https://fastapi.tiangolo.com/release-notes/
      title: "FastAPI 0.169.1 release notes"
      published: "2026-12-27"
      accessed: "2026-12-28"
      quote: "0.169.1 (2026-12-27)"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/fastapi/json"
      title: "PyPI publisher metadata for fastapi"
      published: null
      accessed: "2026-12-03"
      quote: "FastAPI framework, high performance, easy to learn, fast to code, ready for production"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-28"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
