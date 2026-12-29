---
schema_version: 3
description: SecretStorage connects Python applications to the desktop Secret Service API over D-Bus.
description_source: https://pypi.org/pypi/secretstorage/3.5.0/json
latest_known_version: 3.5.0
latest_known_version_source: https://pypi.org/pypi/secretstorage/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: The package supports encrypted sessions with the desktop Secret Service.
aliases: []
registry: pypi/secretstorage
id: secretstorage
name: SecretStorage
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The release history documents encrypted sessions but does not establish post-quantum key exchange.
  sources:
    - url: https://raw.githubusercontent.com/mitya57/secretstorage/3.5.0/README.rst
      title: SecretStorage 3.5.0 README.rst
      published: null
      accessed: 2026-12-29
      quote: |-
        It uses D-Bus `Secret Service`_ API that is supported by GNOME Keyring,
        KWallet (since version 5.97) and KeePassXC.
    - url: https://raw.githubusercontent.com/mitya57/secretstorage/3.5.0/changelog
      title: SecretStorage 3.5.0 changelog
      published: null
      accessed: 2026-12-29
      quote: Add support for encrypted sessions and use them by default.
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The documented D-Bus session support does not establish a signature mechanism.
  sources:
    - url: https://raw.githubusercontent.com/mitya57/secretstorage/3.5.0/README.rst
      title: SecretStorage 3.5.0 README.rst
      published: null
      accessed: 2026-12-29
      quote: |-
        It uses D-Bus `Secret Service`_ API that is supported by GNOME Keyring,
        KWallet (since version 5.97) and KeePassXC.
    - url: https://raw.githubusercontent.com/mitya57/secretstorage/3.5.0/changelog
      title: SecretStorage 3.5.0 changelog
      published: null
      accessed: 2026-12-29
      quote: Add support for encrypted sessions and use them by default.
summary: SecretStorage documents encrypted sessions by default. The evidence leaves key exchange and signature support unknown.
last_verified: 2026-12-29
confidence: unverified
upstream_url: https://github.com/mitya57/secretstorage
dependencies:
  - target: pypi/cryptography
    constraint: ">=2.0"
    usage: runtime
    source: https://pypi.org/pypi/secretstorage/3.5.0/json
    basis: declared
  - target: pypi/jeepney
    constraint: ">=0.6"
    usage: runtime
    source: https://pypi.org/pypi/secretstorage/3.5.0/json
    basis: declared
---

SecretStorage documents encrypted sessions by default. The evidence leaves key exchange and signature support unknown.

This entry covers the D-Bus session with the desktop service. Storage at rest depends on the service implementation.
