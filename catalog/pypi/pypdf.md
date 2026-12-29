---
schema_version: 3
description: A pure-python PDF library capable of splitting, merging, cropping, and transforming PDF files.
description_source: https://pypi.org/pypi/pypdf/json
latest_known_version: 7.4.2
latest_known_version_source: https://pypi.org/pypi/pypdf/json
latest_known_version_checked: 2026-12-19
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: dependency
  phase: build
  reason: Selected tests fetch PDF fixtures over HTTPS and the pre-commit configuration names remote repositories.
aliases: []
registry: pypi/pypdf
id: pypdf
name: pypdf
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Any TLS key exchange on this path depends on the Python HTTPS client or the tool that retrieves development hooks.
  sources:
    - url: https://raw.githubusercontent.com/py-pdf/pypdf/7.4.2/pyproject.toml
      title: py-pdf/pypdf 7.4.2 pyproject.toml
      published: null
      accessed: 2026-12-29
      quote: addopts = "--disable-socket"
    - url: https://raw.githubusercontent.com/py-pdf/pypdf/7.4.2/pyproject.toml
      title: py-pdf/pypdf 7.4.2 pyproject.toml
      published: null
      accessed: 2026-12-29
      quote: '"enable_socket: Tests which need to download files"'
    - url: https://raw.githubusercontent.com/py-pdf/pypdf/7.4.2/tests/__init__.py
      title: py-pdf/pypdf 7.4.2 __init__.py
      published: null
      accessed: 2026-12-29
      quote: "with urllib.request.urlopen(request, timeout=_DOWNLOAD_TIMEOUT) as response:  # noqa: S310"
    - url: https://raw.githubusercontent.com/py-pdf/pypdf/7.4.2/tests/test_reader.py
      title: py-pdf/pypdf 7.4.2 test_reader.py
      published: null
      accessed: 2026-12-29
      quote: |-
        @pytest.mark.enable_socket
        def test_read_utf8_text_strings():
    - url: https://raw.githubusercontent.com/py-pdf/pypdf/7.4.2/tests/test_reader.py
      title: py-pdf/pypdf 7.4.2 test_reader.py
      published: null
      accessed: 2026-12-29
      quote: |-
        "https://raw.githubusercontent.com/pdf-association/pdf20examples/"
                "c20f2c17bfcc4baab7cfe62e70fae64caf14d5fa/pdf20-utf8-test.pdf"
            )
            reader = PdfReader(BytesIO(get_data_from_url(url=url, name="pdf20-utf8-test.pdf")))
    - url: https://raw.githubusercontent.com/py-pdf/pypdf/7.4.2/.pre-commit-config.yaml
      title: py-pdf/pypdf 7.4.2 .pre-commit-config.yaml
      published: null
      accessed: 2026-12-29
      quote: "-   repo: https://github.com/pre-commit/pre-commit-hooks"
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Server authentication on this path depends on the Python HTTPS client or the tool that retrieves development hooks.
  sources:
    - url: https://raw.githubusercontent.com/py-pdf/pypdf/7.4.2/pyproject.toml
      title: py-pdf/pypdf 7.4.2 pyproject.toml
      published: null
      accessed: 2026-12-29
      quote: addopts = "--disable-socket"
    - url: https://raw.githubusercontent.com/py-pdf/pypdf/7.4.2/pyproject.toml
      title: py-pdf/pypdf 7.4.2 pyproject.toml
      published: null
      accessed: 2026-12-29
      quote: '"enable_socket: Tests which need to download files"'
    - url: https://raw.githubusercontent.com/py-pdf/pypdf/7.4.2/tests/__init__.py
      title: py-pdf/pypdf 7.4.2 __init__.py
      published: null
      accessed: 2026-12-29
      quote: "with urllib.request.urlopen(request, timeout=_DOWNLOAD_TIMEOUT) as response:  # noqa: S310"
    - url: https://raw.githubusercontent.com/py-pdf/pypdf/7.4.2/tests/test_reader.py
      title: py-pdf/pypdf 7.4.2 test_reader.py
      published: null
      accessed: 2026-12-29
      quote: |-
        @pytest.mark.enable_socket
        def test_read_utf8_text_strings():
    - url: https://raw.githubusercontent.com/py-pdf/pypdf/7.4.2/tests/test_reader.py
      title: py-pdf/pypdf 7.4.2 test_reader.py
      published: null
      accessed: 2026-12-29
      quote: |-
        "https://raw.githubusercontent.com/pdf-association/pdf20examples/"
                "c20f2c17bfcc4baab7cfe62e70fae64caf14d5fa/pdf20-utf8-test.pdf"
            )
            reader = PdfReader(BytesIO(get_data_from_url(url=url, name="pdf20-utf8-test.pdf")))
    - url: https://raw.githubusercontent.com/py-pdf/pypdf/7.4.2/.pre-commit-config.yaml
      title: py-pdf/pypdf 7.4.2 .pre-commit-config.yaml
      published: null
      accessed: 2026-12-29
      quote: "-   repo: https://github.com/pre-commit/pre-commit-hooks"
summary: pypdf processes local PDFs. Tests marked for network access can fetch missing samples over HTTPS through Python’s URL library. Development hooks also reference remote repositories.
last_verified: 2026-12-09
confidence: primary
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

pypdf processes local PDFs. Tests marked for network access can fetch missing samples over HTTPS through Python’s URL library. Development hooks also reference remote repositories.
