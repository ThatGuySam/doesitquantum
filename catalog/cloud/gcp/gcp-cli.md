---
schema_version: 3
description: The gcloud CLI manages Google Cloud resources from a terminal.
description_source: https://cloud.google.com/sdk/gcloud
latest_known_version: 595.0.0
latest_known_version_source: https://docs.cloud.google.com/sdk/docs/release-notes
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
id: "gcp-cli"
name: "gcloud CLI transport"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Google Cloud"
parent: "gcp"
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The interpreter can vary across installations."
  sources:
    - url: "https://docs.cloud.google.com/sdk/gcloud/reference/topic/startup"
      title: "gcloud topic startup | Google Cloud SDK | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "Python interpreter selection and environment variables."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Check the installed CLI interpreter and TLS build before treating SDK guarantees as gcloud guarantees."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://docs.cloud.google.com/sdk/gcloud/reference/topic/startup"
docs_title: "gcloud topic startup | Google Cloud SDK | Google Cloud Documentation"
how_to_check: "Check the installed CLI interpreter and TLS build before treating SDK guarantees as gcloud guarantees."
headline_scope: tls
scope_sources:
  - url: https://docs.cloud.google.com/sdk/gcloud/reference/topic/startup
    title: gcloud topic startup | Google Cloud SDK | Google Cloud Documentation
    published: null
    accessed: '2026-12-03'
    quote: Python interpreter selection and environment variables.
    id: key-exchange-1
scopes:
  - id: tls
    label: gcloud outbound HTTPS
    operation: tls
    plane: data
    applies_when: Check the installed CLI interpreter and TLS build before treating SDK guarantees as gcloud guarantees.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: The CLI can select a different Python interpreter, so the deployed TLS group is undetermined.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: python
        target: runtime/python
        version_constraint: Installed gcloud interpreter
        applies_when: Check the installed CLI interpreter and TLS build before treating SDK guarantees as gcloud guarantees.
        feature: gcloud Python runtime selection
        source_refs:
          - key-exchange-1
        selection: unresolved
        evaluation:
          status: unresolved
          note: The installation can select different Python builds and their SSL libraries.
dependencies:
  - target: runtime/python
    constraint: gcloud CLI 595.0.0 x86-64 and Arm Linux distributions using their bundled CPython for outbound HTTPS
    basis: inferred
    phase: runtime
    usage: possible
    source: https://docs.cloud.google.com/sdk/docs/install-sdk
---

Check the installed CLI interpreter and TLS build before treating SDK guarantees as gcloud guarantees.
