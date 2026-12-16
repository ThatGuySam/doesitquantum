---
schema_version: 3
description: lxml provides Python APIs for processing XML and HTML.
description_source: https://pypi.org/pypi/lxml/json
latest_known_version: 6.2.1
latest_known_version_source: https://pypi.org/pypi/lxml/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: pypi/lxml
dependencies:
  - target: pypi/beautifulsoup4
    constraint: ; extra == "htmlsoup"
    usage: possible
    source: https://pypi.org/pypi/lxml/6.2.1/json
    basis: declared
  - target: pypi/cssselect
    constraint: '>=0.7; extra == "cssselect"'
    usage: possible
    source: https://pypi.org/pypi/lxml/6.2.1/json
    basis: declared
  - target: pypi/html5lib
    constraint: ; extra == "html5"
    usage: possible
    source: https://pypi.org/pypi/lxml/6.2.1/json
    basis: declared
  - target: pypi/lxml-html-clean
    constraint: ; extra == "html-clean"
    usage: possible
    source: https://pypi.org/pypi/lxml/6.2.1/json
    basis: declared
id: "lxml"
name: "lxml"
kind: "package"
ecosystem: "pypi"
vendor: "lxml"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/lxml/json"
      title: "PyPI publisher metadata for lxml"
      published: null
      accessed: "2026-12-03"
      quote: "Powerful and Pythonic XML processing library combining libxml2/libxslt with the ElementTree API."
    - url: "https://lxml.de/parsing.html"
      title: "lxml parser network features since 6.0"
      published: null
      accessed: "2026-12-16"
      quote: "As of lxml 6.0, however, HTTP, FTP and zlib support have become optional features\nthat can be enabled and disabled at compile time in libxml2."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/lxml/json"
      title: "PyPI publisher metadata for lxml"
      published: null
      accessed: "2026-12-03"
      quote: "Powerful and Pythonic XML processing library combining libxml2/libxslt with the ElementTree API."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-16"
confidence: "primary"
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/lxml/lxml/lxml-6.2.1/buildlibxml.py
    title: lxml 6.2.1 source build HTTPS downloads
    published: null
    accessed: 2026-12-10
    quote: LIBXML2_LOCATION = 'https://download.gnome.org/sources/libxml2/'
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: No public-key cryptography in the package’s documented role.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: HTTPS archive downloads in a static source build
    operation: tls
    plane: data
    applies_when: A CPython build uses STATIC_DEPS and downloads XML library dependencies from their HTTPS source locations.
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
        target: runtime/python
        version_constraint: lxml 6.2.1 static source build
        applies_when: A CPython build uses STATIC_DEPS and downloads XML library dependencies from their HTTPS source locations.
        feature: HTTPS archive downloads in a static source build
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
        target: runtime/python
        version_constraint: lxml 6.2.1 static source build
        applies_when: A CPython build uses STATIC_DEPS and downloads XML library dependencies from their HTTPS source locations.
        feature: HTTPS archive downloads in a static source build
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

No public-key cryptography in the package’s documented role.

Since lxml 6.0, [HTTP and FTP support in the parser](https://lxml.de/parsing.html) depends on compile-time options in libxml2. The [static build script](https://raw.githubusercontent.com/lxml/lxml/lxml-6.2.1/buildlibxml.py) separately downloads dependencies over HTTPS.
