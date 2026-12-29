---
schema_version: 3
description: The little ASGI library that shines.
description_source: https://pypi.org/pypi/starlette/json
latest_known_version: 1.11.2
latest_known_version_source: https://pypi.org/pypi/starlette/json
latest_known_version_checked: 2026-12-20
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: A documented dependency provides network or public-key operations.
aliases: []
registry: pypi/starlette
dependencies:
  - target: pypi/anyio
    constraint: <5,>=4.0.0
    usage: runtime
    source: https://pypi.org/pypi/starlette/1.11.2/json
    basis: declared
  - target: pypi/httpx
    constraint: <0.29.0,>=0.27.0; extra == "full"
    usage: possible
    source: https://pypi.org/pypi/starlette/1.11.2/json
    basis: declared
  - target: pypi/httpx2
    constraint: '>=2.0.0; extra == "full"'
    usage: possible
    source: https://pypi.org/pypi/starlette/1.11.2/json
    basis: declared
  - target: pypi/itsdangerous
    constraint: ; extra == "full"
    usage: possible
    source: https://pypi.org/pypi/starlette/1.11.2/json
    basis: declared
  - target: pypi/jinja2
    constraint: ; extra == "full"
    usage: possible
    source: https://pypi.org/pypi/starlette/1.11.2/json
    basis: declared
  - target: pypi/opentelemetry-api
    constraint: ; extra == "full"
    usage: possible
    source: https://pypi.org/pypi/starlette/1.11.2/json
    basis: declared
  - target: pypi/python-multipart
    constraint: '>=0.0.18; extra == "full"'
    usage: possible
    source: https://pypi.org/pypi/starlette/1.11.2/json
    basis: declared
  - target: pypi/pyyaml
    constraint: ; extra == "full"
    usage: possible
    source: https://pypi.org/pypi/starlette/1.11.2/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: '>=4.10.0; python_version < "3.13"'
    usage: possible
    source: https://pypi.org/pypi/starlette/1.11.2/json
    basis: declared
id: "starlette"
name: "starlette"
kind: "package"
ecosystem: "pypi"
vendor: "Kludex"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/starlette/json"
      title: "PyPI publisher metadata for starlette"
      published: null
      accessed: "2026-12-03"
      quote: "The little ASGI library that shines."
    - url: "https://raw.githubusercontent.com/Kludex/starlette/1.11.2/starlette/middleware/httpsredirect.py"
      title: "Starlette 1.11.2 HTTPS redirect middleware"
      published: null
      accessed: "2026-12-24"
      quote: "redirect_scheme = {\"http\": \"https\", \"ws\": \"wss\"}[url.scheme]"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/starlette/json"
      title: "PyPI publisher metadata for starlette"
      published: null
      accessed: "2026-12-03"
      quote: "The little ASGI library that shines."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-24"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.

In 1.11.2, [HTTPSRedirectMiddleware](https://raw.githubusercontent.com/Kludex/starlette/1.11.2/starlette/middleware/httpsredirect.py) redirects HTTP to HTTPS and WS to WSS. Check the server or proxy that terminates TLS for the negotiated algorithms.
