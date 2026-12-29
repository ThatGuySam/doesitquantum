---
schema_version: 3
description: The Microsoft Authentication Extensions library stores MSAL token caches across desktop operating systems.
description_source: https://pypi.org/pypi/msal-extensions/1.3.1/json
latest_known_version: 1.3.1
latest_known_version_source: https://pypi.org/pypi/msal-extensions/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: dependency
  reason: The library delegates cache protection to the operating system or a platform service.
aliases: []
registry: pypi/msal-extensions
id: msal-extensions
name: Microsoft Authentication Extensions for Python
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The selected platform service handles cache protection.
  sources:
    - url: https://raw.githubusercontent.com/AzureAD/microsoft-authentication-extensions-for-python/1.3.1/README.md
      title: Microsoft Authentication Extensions for Python 1.3.1 README.md
      published: null
      accessed: 2026-12-29
      quote: The Microsoft Authentication Extensions for Python offers secure mechanisms for client applications to perform cross-platform token cache serialization and persistence.
    - url: https://raw.githubusercontent.com/AzureAD/microsoft-authentication-extensions-for-python/1.3.1/README.md
      title: Microsoft Authentication Extensions for Python 1.3.1 README.md
      published: null
      accessed: 2026-12-29
      quote: "- Linux - [LibSecret](https://wiki.gnome.org/Projects/Libsecret) is used for encryption."
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The cache persistence API delegates protection to the platform service.
  sources:
    - url: https://raw.githubusercontent.com/AzureAD/microsoft-authentication-extensions-for-python/1.3.1/README.md
      title: Microsoft Authentication Extensions for Python 1.3.1 README.md
      published: null
      accessed: 2026-12-29
      quote: The Microsoft Authentication Extensions for Python offers secure mechanisms for client applications to perform cross-platform token cache serialization and persistence.
    - url: https://raw.githubusercontent.com/AzureAD/microsoft-authentication-extensions-for-python/1.3.1/README.md
      title: Microsoft Authentication Extensions for Python 1.3.1 README.md
      published: null
      accessed: 2026-12-29
      quote: "- Linux - [LibSecret](https://wiki.gnome.org/Projects/Libsecret) is used for encryption."
summary: Cache protection depends on the platform service. Its key exchange and signature support need separate review.
last_verified: 2026-12-29
confidence: primary
upstream_url: https://github.com/AzureAD/microsoft-authentication-extensions-for-python
dependencies:
  - target: pypi/msal
    constraint: <2,>=1.29
    usage: runtime
    source: https://pypi.org/pypi/msal-extensions/1.3.1/json
    basis: declared
    relationship: context
    scope: MSAL supplies the cache interface. The platform service handles persistence.
  - target: pypi/portalocker
    constraint: <4,>=1.4; extra == "portalocker"
    usage: possible
    source: https://pypi.org/pypi/msal-extensions/1.3.1/json
    basis: declared
    relationship: context
    scope: The optional file lock coordinates cache access separately from platform storage protection.
---

Cache protection depends on the platform service. Its key exchange and signature support need separate review.

The documentation lists DPAPI on Windows, Keychain on macOS and LibSecret on Linux. This entry covers cache persistence. MSAL handles authentication separately.
