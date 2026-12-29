---
schema_version: 3
description: A pure-python PDF library capable of splitting, merging, cropping, and transforming PDF files.
description_source: https://pypi.org/pypi/pypdf/json
latest_known_version: 7.4.2
latest_known_version_source: https://pypi.org/pypi/pypdf/json
latest_known_version_checked: 2026-12-19
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package processes PDF documents locally and supports password-based encryption.
aliases: []
registry: pypi/pypdf
id: pypdf
name: pypdf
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
  sources: []
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The package processes PDF documents locally and supports password-based encryption.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/py-pdf/pypdf
dependencies:
  - target: pypi/arabic-reshaper
    constraint: ; extra == "full"
    usage: possible
    source: https://pypi.org/pypi/pypdf/7.4.2/json
    basis: declared
  - target: pypi/arabic-reshaper
    constraint: ; extra == "rtl-text"
    usage: possible
    source: https://pypi.org/pypi/pypdf/7.4.2/json
    basis: declared
  - target: pypi/brotli
    constraint: '>=1.2.0; extra == "brotli"'
    usage: possible
    source: https://pypi.org/pypi/pypdf/7.4.2/json
    basis: declared
  - target: pypi/brotli
    constraint: '>=1.2.0; extra == "full"'
    usage: possible
    source: https://pypi.org/pypi/pypdf/7.4.2/json
    basis: declared
  - target: pypi/cryptography
    constraint: '>=43; extra == "crypto"'
    usage: possible
    source: https://pypi.org/pypi/pypdf/7.4.2/json
    basis: declared
  - target: pypi/cryptography
    constraint: '>=43; extra == "full"'
    usage: possible
    source: https://pypi.org/pypi/pypdf/7.4.2/json
    basis: declared
  - target: pypi/flit
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/pypdf/7.4.2/json
    basis: declared
    phase: build
  - target: pypi/fonttools
    constraint: ; extra == "fonts"
    usage: possible
    source: https://pypi.org/pypi/pypdf/7.4.2/json
    basis: declared
  - target: pypi/fonttools
    constraint: ; extra == "full"
    usage: possible
    source: https://pypi.org/pypi/pypdf/7.4.2/json
    basis: declared
  - target: pypi/myst-parser
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/pypdf/7.4.2/json
    basis: declared
    phase: build
  - target: pypi/pillow
    constraint: '>=8.0.0; extra == "full"'
    usage: possible
    source: https://pypi.org/pypi/pypdf/7.4.2/json
    basis: declared
  - target: pypi/pillow
    constraint: '>=8.0.0; extra == "image"'
    usage: possible
    source: https://pypi.org/pypi/pypdf/7.4.2/json
    basis: declared
  - target: pypi/pip-tools
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/pypdf/7.4.2/json
    basis: declared
    phase: build
  - target: pypi/pre-commit
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/pypdf/7.4.2/json
    basis: declared
    phase: build
  - target: pypi/pycryptodome
    constraint: ; extra == "cryptodome"
    usage: possible
    source: https://pypi.org/pypi/pypdf/7.4.2/json
    basis: declared
  - target: pypi/pytest-cov
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/pypdf/7.4.2/json
    basis: declared
    phase: build
  - target: pypi/pytest-socket
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/pypdf/7.4.2/json
    basis: declared
    phase: build
  - target: pypi/pytest-timeout
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/pypdf/7.4.2/json
    basis: declared
    phase: build
  - target: pypi/pytest-xdist
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/pypdf/7.4.2/json
    basis: declared
    phase: build
  - target: pypi/python-bidi
    constraint: ; extra == "full"
    usage: possible
    source: https://pypi.org/pypi/pypdf/7.4.2/json
    basis: declared
  - target: pypi/python-bidi
    constraint: ; extra == "rtl-text"
    usage: possible
    source: https://pypi.org/pypi/pypdf/7.4.2/json
    basis: declared
  - target: pypi/sphinx
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/pypdf/7.4.2/json
    basis: declared
    phase: build
  - target: pypi/sphinx-rtd-theme
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/pypdf/7.4.2/json
    basis: declared
    phase: build
  - target: pypi/typing-extensions
    constraint: '>=4.0; python_version < "3.11"'
    usage: possible
    source: https://pypi.org/pypi/pypdf/7.4.2/json
    basis: declared
  - target: pypi/wheel
    constraint: ; extra == "dev"
    usage: possible
    source: https://pypi.org/pypi/pypdf/7.4.2/json
    basis: declared
    phase: build
---

The package processes PDF documents locally and supports password-based encryption.
