---
schema_version: 3
description: A high performance Python library for data extraction, analysis, conversion & manipulation of PDF (and other) documents.
description_source: https://pypi.org/pypi/pymupdf/json
latest_known_version: "2.2"
latest_known_version_source: https://pypi.org/pypi/pymupdf/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: A PyMuPDF source build downloads the MuPDF source archive when a local or system copy is unavailable.
  phase: build
aliases: []
registry: pypi/pymupdf
id: pymupdf
name: pymupdf
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The build can use a packaged archive, a cached archive or an explicitly selected local or system copy.
  sources:
    - url: https://raw.githubusercontent.com/pymupdf/PyMuPDF/2.2/setup.py
      title: pymupdf 2.2 network behavior
      accessed: 2026-12-10
      published: null
      quote: urllib.request.urlretrieve( location, local_tgz + '-')
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Public-key authentication for this path has not been assessed.
  sources: []
summary: A PyMuPDF source build downloads the MuPDF source archive when a local or system copy is unavailable.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/pymupdf/pymupdf
dependencies:
  - target: pypi/networkx
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/pymupdf/2.2/json
    basis: declared
  - target: pypi/numpy
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/pymupdf/2.2/json
    basis: declared
  - target: pypi/onnxruntime
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/pymupdf/2.2/json
    basis: declared
  - target: pypi/psutil
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/pymupdf/2.2/json
    basis: declared
  - target: pypi/pymupdf-layout
    constraint: ==2.2
    usage: runtime
    source: https://pypi.org/pypi/pymupdf/2.2/json
    basis: declared
  - target: pypi/pymupdf4llm
    constraint: ==2.2
    usage: runtime
    source: https://pypi.org/pypi/pymupdf/2.2/json
    basis: declared
  - target: pypi/pyyaml
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/pymupdf/2.2/json
    basis: declared
  - target: pypi/tabulate
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/pymupdf/2.2/json
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/pymupdf/PyMuPDF/2.2/setup.py
    title: PyMuPDF 2.2 source download
    published: null
    accessed: 2026-12-10
    quote: urllib.request.urlretrieve( location, local_tgz + '-')
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: A PyMuPDF source build downloads the MuPDF source archive when a local or system copy is unavailable.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: The build can use a packaged archive, a cached archive or an explicitly selected local or system copy.
        source_refs: []
      - role: client
        capability: signatures
        status: unknown
        note: Public-key authentication for this path has not been assessed.
        source_refs: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: MuPDF source archive download
    operation: tls
    plane: data
    applies_when: A CPython source build downloads the MuPDF archive over HTTPS using urllib.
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
        version_constraint: PyMuPDF 2.2 source build
        applies_when: A CPython source build downloads the MuPDF archive over HTTPS using urllib.
        feature: MuPDF source archive download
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
        version_constraint: PyMuPDF 2.2 source build
        applies_when: A CPython source build downloads the MuPDF archive over HTTPS using urllib.
        feature: MuPDF source archive download
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

A PyMuPDF source build downloads the MuPDF source archive when a local or system copy is unavailable.

The build can use a packaged archive, a cached archive or an explicitly selected local or system copy.
