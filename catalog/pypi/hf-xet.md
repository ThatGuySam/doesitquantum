---
schema_version: 3
description: Fast transfer of large files with the Hugging Face Hub.
description_source: https://pypi.org/pypi/hf-xet/json
latest_known_version: 1.8.2
latest_known_version_source: https://pypi.org/pypi/hf-xet/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The package uploads and downloads data from Hugging Face Xet storage over HTTPS.
aliases: []
registry: pypi/hf-xet
id: hf-xet
name: hf-xet
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The package uploads and downloads data from Hugging Face Xet storage over HTTPS.
last_verified: 2026-12-14
confidence: unverified
upstream_url: https://github.com/huggingface/xet-core
dependencies:
  - target: pypi/pytest
    constraint: ; extra == "tests"
    usage: possible
    source: https://pypi.org/pypi/hf-xet/1.8.2/json
    basis: declared
    phase: build
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/huggingface/xet-core/v1.8.2/xet_client/Cargo.toml
    title: Hugging Face Xet HTTP transport
    published: null
    accessed: 2026-12-14
    quote: rustls-tls = ["reqwest/rustls"]
  - url: https://raw.githubusercontent.com/huggingface/xet-core/v1.8.2/xet_client/Cargo.toml
    title: Xet client v1.8.2 default features
    published: null
    accessed: 2026-12-14
    quote: "default = [\"rustls-tls\"]"
    id: xet-client-default
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: The package uploads and downloads data from Hugging Face Xet storage over HTTPS.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        source_refs: []
      - role: client
        capability: signatures
        status: unknown
        source_refs: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: Hugging Face Xet HTTP transport
    operation: tls
    plane: data
    applies_when: HTTPS transfers through the Xet client with rustls-tls, its default Cargo feature in v1.8.2.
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
        target: crates/reqwest
        version_constraint: Reqwest version and rustls feature selected by the build
        applies_when: HTTPS transfers through the Xet client with rustls-tls, its default Cargo feature in v1.8.2.
        feature: Hugging Face Xet HTTP transport
        source_refs:
          - trace-provider-1
          - xet-client-default
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: crates/reqwest
        version_constraint: Reqwest version and rustls feature selected by the build
        applies_when: HTTPS transfers through the Xet client with rustls-tls, its default Cargo feature in v1.8.2.
        feature: Hugging Face Xet HTTP transport
        source_refs:
          - trace-provider-1
          - xet-client-default
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

The package uploads and downloads data from Hugging Face Xet storage over HTTPS.
