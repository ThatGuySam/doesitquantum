---
schema_version: 3
description: Docutils converts plain text and reStructuredText documents to formats including HTML and XML.
description_source: https://pypi.org/pypi/docutils/0.23.2/json
latest_known_version: 0.23.2
latest_known_version_source: https://pypi.org/pypi/docutils/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: Document processing can fetch external data through the URL options of the raw and CSV table directives.
  phase: runtime
aliases: []
registry: pypi/docutils
id: docutils
name: Docutils
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The client library and server determine the negotiated group for an HTTPS document inclusion.
  sources:
    - url: https://pypi.org/pypi/docutils/0.23.2/json
      title: Docutils 0.23.2 release description
      published: null
      accessed: 2026-12-28
      quote: Use the `front-end scripts`_ to convert reStructuredText documents.
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The remote server determines the certificate chain for that retrieval.
  sources:
    - url: https://pypi.org/pypi/docutils/0.23.2/json
      title: Docutils 0.23.2 release description
      published: null
      accessed: 2026-12-28
      quote: Use the `front-end scripts`_ to convert reStructuredText documents.
summary: Some directives can fetch remote content. Key exchange and certificate signatures for HTTPS retrieval remain unknown.
last_verified: 2026-12-29
confidence: unverified
upstream_url: https://docutils.sourceforge.io/
dependencies: []
---

Some directives can fetch remote content. Key exchange and certificate signatures for HTTPS retrieval remain unknown.

The [release archive](https://files.pythonhosted.org/packages/7b/23/ea3a45c92502f5ce03735e02bbd9ce2f140817a0768f728cfa7307f7acc5/docutils-0.23.2.tar.gz) documents `file_insertion_enabled` in `docs/user/config.rst`. The setting controls “directives with option "url" or "file"” and defaults to enabled. The URL options are documented in `docs/ref/rst/directives.rst`.
