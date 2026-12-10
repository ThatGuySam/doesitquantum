---
schema_version: 3
description: Settings management using Pydantic.
description_source: https://pypi.org/pypi/pydantic-settings/json
latest_known_version: 2.16.4
latest_known_version_source: https://pypi.org/pypi/pydantic-settings/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: A documented dependency provides network or public-key operations.
aliases: []
registry: pypi/pydantic-settings
dependencies:
  - target: pypi/azure-identity
    constraint: '>=1.16.0; extra == "azure-key-vault"'
    usage: possible
    source: https://pypi.org/pypi/pydantic-settings/2.16.4/json
    basis: declared
  - target: pypi/azure-keyvault-secrets
    constraint: '>=4.8.0; extra == "azure-key-vault"'
    usage: possible
    source: https://pypi.org/pypi/pydantic-settings/2.16.4/json
    basis: declared
  - target: pypi/boto3
    constraint: '>=1.35.0; extra == "aws-secrets-manager"'
    usage: possible
    source: https://pypi.org/pypi/pydantic-settings/2.16.4/json
    basis: declared
  - target: pypi/boto3
    constraint: '>=1.35.0; extra == "aws-systems-manager"'
    usage: possible
    source: https://pypi.org/pypi/pydantic-settings/2.16.4/json
    basis: declared
  - target: pypi/google-cloud-secret-manager
    constraint: '>=2.23.1; extra == "gcp-secret-manager"'
    usage: possible
    source: https://pypi.org/pypi/pydantic-settings/2.16.4/json
    basis: declared
  - target: pypi/pydantic
    constraint: ">=2.7.0"
    usage: runtime
    source: https://pypi.org/pypi/pydantic-settings/2.16.4/json
    basis: declared
  - target: pypi/python-dotenv
    constraint: ">=1.2.2"
    usage: runtime
    source: https://pypi.org/pypi/pydantic-settings/2.16.4/json
    basis: declared
  - target: pypi/pyyaml
    constraint: '>=6.0.1; extra == "yaml"'
    usage: possible
    source: https://pypi.org/pypi/pydantic-settings/2.16.4/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: ">=4.0.0"
    usage: runtime
    source: https://pypi.org/pypi/pydantic-settings/2.16.4/json
    basis: declared
  - target: pypi/typing-inspection
    constraint: ">=0.4.0"
    usage: runtime
    source: https://pypi.org/pypi/pydantic-settings/2.16.4/json
    basis: declared
id: "pydantic-settings"
name: "pydantic-settings"
kind: "package"
ecosystem: "pypi"
vendor: "pydantic"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/pydantic-settings/json"
      title: "PyPI publisher metadata for pydantic-settings"
      published: null
      accessed: "2026-12-03"
      quote: "Settings management using Pydantic"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/pydantic-settings/json"
      title: "PyPI publisher metadata for pydantic-settings"
      published: null
      accessed: "2026-12-03"
      quote: "Settings management using Pydantic"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
