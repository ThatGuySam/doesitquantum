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
last_verified: "2026-12-24"
confidence: "primary"
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/pydantic/pydantic-settings/v2.16.4/pydantic_settings/sources/providers/aws.py
    title: pydantic-settings 2.16.4 AWS providers
    published: null
    accessed: 2026-12-24
    quote: "self._secretsmanager_client = boto3_client('secretsmanager', region_name=region_name, endpoint_url=endpoint_url)"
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
    label: AWS Secrets Manager settings
    operation: tls
    plane: data
    applies_when: The application selects the AWS Secrets Manager source and uses the default HTTPS service endpoint.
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
        target: pypi/boto3
        version_constraint: pydantic-settings 2.16.4 with the aws-secrets-manager extra
        applies_when: The application selects the AWS Secrets Manager source and uses the default HTTPS service endpoint.
        feature: AWS Secrets Manager settings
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
        target: pypi/boto3
        version_constraint: pydantic-settings 2.16.4 with the aws-secrets-manager extra
        applies_when: The application selects the AWS Secrets Manager source and uses the default HTTPS service endpoint.
        feature: AWS Secrets Manager settings
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

No public-key cryptography in the package’s documented role.

The [AWS Secrets Manager source](https://raw.githubusercontent.com/pydantic/pydantic-settings/v2.16.4/pydantic_settings/sources/providers/aws.py) in pydantic-settings 2.16.4 creates a Boto3 client.
