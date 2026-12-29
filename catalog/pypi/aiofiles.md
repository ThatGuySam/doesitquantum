---
schema_version: 3
description: aiofiles lets asyncio applications read and write local files.
description_source: https://raw.githubusercontent.com/Tinche/aiofiles/v25.1.0/README.md
latest_known_version: 25.1.0
latest_known_version_source: https://pypi.org/pypi/aiofiles/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The library dispatches local file operations to a thread pool.
aliases: []
registry: pypi/aiofiles
id: aiofiles
name: aiofiles
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Reading or writing a local file requires no peer handshake.
  sources:
    - url: https://raw.githubusercontent.com/Tinche/aiofiles/v25.1.0/README.md
      title: aiofiles 25.1.0 README.md
      published: null
      accessed: 2026-12-29
      quote: |-
        **aiofiles** is an Apache2 licensed library, written in Python, for handling local
        disk files in asyncio applications.
    - url: https://raw.githubusercontent.com/Tinche/aiofiles/v25.1.0/README.md
      title: aiofiles 25.1.0 README.md
      published: null
      accessed: 2026-12-29
      quote: |-
        introducing asynchronous versions of files that support delegating operations to
        a separate thread pool.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The file API does not sign or authenticate file contents.
  sources:
    - url: https://raw.githubusercontent.com/Tinche/aiofiles/v25.1.0/README.md
      title: aiofiles 25.1.0 README.md
      published: null
      accessed: 2026-12-29
      quote: |-
        **aiofiles** is an Apache2 licensed library, written in Python, for handling local
        disk files in asyncio applications.
    - url: https://raw.githubusercontent.com/Tinche/aiofiles/v25.1.0/README.md
      title: aiofiles 25.1.0 README.md
      published: null
      accessed: 2026-12-29
      quote: |-
        introducing asynchronous versions of files that support delegating operations to
        a separate thread pool.
summary: Async file I/O uses local disk operations. Any transport belongs to the calling application.
last_verified: 2026-12-29
confidence: primary
dependencies: []
upstream_url: https://github.com/Tinche/aiofiles
---

Async file I/O uses local disk operations. Any transport belongs to the calling application.
