---
schema_version: 3
description: pypdfium2 provides Python bindings and utilities for PDFium.
description_source: https://pypi.org/pypi/pypdfium2/5.16.1/json
latest_known_version: 5.16.1
latest_known_version_source: https://pypi.org/pypi/pypdfium2/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: Source installation can download a PDFium binary from an upstream release.
  phase: build
aliases: []
registry: pypi/pypdfium2
id: pypdfium2
name: pypdfium2
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The installer’s HTTPS stack and the upstream release host determine the key exchange.
  sources:
    - url: https://raw.githubusercontent.com/pypdfium2-team/pypdfium2/5.16.1/README.md
      title: pypdfium2 5.16.1 README.md
      published: null
      accessed: 2026-12-29
      quote: Typically, this means a binary will be downloaded from `pdfium-binaries` and bundled into pypdfium2, and ctypesgen will be called on pdfium headers to produce the bindings interface.
    - url: https://raw.githubusercontent.com/pypdfium2-team/pypdfium2/5.16.1/setupsrc/base.py
      title: pypdfium2 5.16.1 base.py
      published: null
      accessed: 2026-12-29
      quote: ReleaseRepo    = "https://github.com/bblanchon/pdfium-binaries"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The release host’s TLS certificate chain is separate from any artifact attestation.
  sources:
    - url: https://raw.githubusercontent.com/pypdfium2-team/pypdfium2/5.16.1/README.md
      title: pypdfium2 5.16.1 README.md
      published: null
      accessed: 2026-12-29
      quote: Typically, this means a binary will be downloaded from `pdfium-binaries` and bundled into pypdfium2, and ctypesgen will be called on pdfium headers to produce the bindings interface.
    - url: https://raw.githubusercontent.com/pypdfium2-team/pypdfium2/5.16.1/setupsrc/base.py
      title: pypdfium2 5.16.1 base.py
      published: null
      accessed: 2026-12-29
      quote: ReleaseRepo    = "https://github.com/bblanchon/pdfium-binaries"
summary: Source setup can fetch PDFium over HTTPS. Key exchange and authentication signatures for the download remain unknown.
last_verified: 2026-12-29
confidence: unverified
upstream_url: https://github.com/pypdfium2-team/pypdfium2
dependencies: []
---

Source setup can fetch PDFium over HTTPS. Key exchange and authentication signatures for the download remain unknown.

The [setup configuration](https://raw.githubusercontent.com/pypdfium2-team/pypdfium2/5.16.1/setupsrc/base.py) selects an upstream binary release. A compatible prebuilt wheel follows a different installation path. This assessment covers source installation and excludes document signing.
