---
schema_version: 3
description: structlog processes Python log events as structured data and renders or forwards the output.
description_source: https://pypi.org/pypi/structlog/26.1.0/json
latest_known_version: 26.1.0
latest_known_version_source: https://pypi.org/pypi/structlog/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: dependency
  reason: The project lists remote repositories for development hooks run through pre-commit.
  phase: build
aliases: []
registry: pypi/structlog
id: structlog
name: structlog
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Development hook retrieval uses an external client.
  sources:
    - url: https://raw.githubusercontent.com/hynek/structlog/26.1.0/README.md
      title: structlog 26.1.0 README.md
      published: null
      accessed: 2026-12-29
      quote: "The output format is just as flexible and *structlog* comes with support for JSON, [*logfmt*](https://brandur.org/logfmt), as well as pretty console output out-of-the-box:"
    - url: https://raw.githubusercontent.com/hynek/structlog/26.1.0/.pre-commit-config.yaml
      title: structlog 26.1.0 .pre-commit-config.yaml
      published: null
      accessed: 2026-12-29
      quote: "repo: https://github.com/astral-sh/ruff-pre-commit"
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The development transport determines how the repository host is authenticated.
  sources:
    - url: https://raw.githubusercontent.com/hynek/structlog/26.1.0/README.md
      title: structlog 26.1.0 README.md
      published: null
      accessed: 2026-12-29
      quote: "The output format is just as flexible and *structlog* comes with support for JSON, [*logfmt*](https://brandur.org/logfmt), as well as pretty console output out-of-the-box:"
    - url: https://raw.githubusercontent.com/hynek/structlog/26.1.0/.pre-commit-config.yaml
      title: structlog 26.1.0 .pre-commit-config.yaml
      published: null
      accessed: 2026-12-29
      quote: "repo: https://github.com/astral-sh/ruff-pre-commit"
summary: Remote development hooks rely on the tool that retrieves them. Its key exchange and signature support remain unresolved.
last_verified: 2026-12-29
confidence: primary
upstream_url: https://github.com/hynek/structlog
dependencies:
  - target: pypi/typing-extensions
    constraint: ; python_version < "3.11"
    usage: possible
    source: https://pypi.org/pypi/structlog/26.1.0/json
    basis: declared
---

Remote development hooks rely on the tool that retrieves them. Its key exchange and signature support remain unresolved.

The [hook configuration](https://raw.githubusercontent.com/hynek/structlog/26.1.0/.pre-commit-config.yaml) identifies the development repositories. At runtime, applications select the log output. A separately configured remote logging handler needs its own assessment.
