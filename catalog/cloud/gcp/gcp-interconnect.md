---
schema_version: 3
description: Cloud Interconnect links private networks to Google Cloud.
description_source: https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/macsec-overview
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: direct
  reason: The service carries network traffic between private networks and Google Cloud.
aliases: []
id: "gcp-interconnect"
name: "Cloud Interconnect MACsec link keys"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Google Cloud"
parent: "gcp"
uses_public_key_crypto: "yes"
key_exchange:
  status: not-pq
  since_version: null
  algorithm: Pre-shared keys
  note: ""
  sources:
    - url: https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/macsec-overview
      title: MACsec for Cloud Interconnect overview | Google Cloud Documentation
      published: null
      accessed: 2026-12-03
      quote: set up MACsec by creating MACsec pre-shared keys
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "Google documents pre-shared keys for establishing the MACsec link. This scope has no public-key signature."
  sources:
    - url: "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/macsec-overview"
      title: "MACsec for Cloud Interconnect overview | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "After your Cloud Interconnect connection completes testing and is ready for use, you can set up MACsec by creating MACsec pre-shared keys and configuring your on-premises router."
summary: "Provision MACsec keys for the physical link and assess TLS or HA VPN separately."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "customer-configured"
docs_url: "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/macsec-overview"
docs_title: "MACsec for Cloud Interconnect overview | Google Cloud Documentation"
how_to_check: "Provision MACsec keys for the physical link and assess TLS or HA VPN separately."
statements:
  - url: "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/macsec-overview"
    title: "MACsec for Cloud Interconnect overview | Google Cloud Documentation"
    publisher: "Google Cloud"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "After your Cloud Interconnect connection completes testing and is ready for use, you can set up MACsec by creating MACsec pre-shared keys and configuring your on-premises router."
headline_scope: macsec
scope_sources:
  - url: https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/macsec-overview
    title: MACsec for Cloud Interconnect overview | Google Cloud Documentation
    published: null
    accessed: '2026-12-03'
    quote: set up MACsec by creating MACsec pre-shared keys
    id: key-exchange-1
  - url: https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/macsec-overview
    title: MACsec for Cloud Interconnect overview | Google Cloud Documentation
    published: null
    accessed: '2026-12-03'
    quote: After your Cloud Interconnect connection completes testing and is ready for use, you can set up MACsec by creating MACsec pre-shared keys and configuring your on-premises router.
    id: signatures-1
scopes:
  - id: macsec
    label: Cloud Interconnect MACsec
    operation: macsec
    plane: data
    applies_when: Provision MACsec keys for the physical link and assess TLS or HA VPN separately.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: not-applicable
        note: Provision MACsec keys for the physical link and assess TLS or HA VPN separately.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-applicable
        note: Google documents pre-shared keys for establishing the MACsec link. This scope has no public-key signature.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures:
        status: none
        note: Cloud Interconnect MACsec uses a pre-shared symmetric key without a public-key signing operation.
        source_refs:
          - key-exchange-1
    requirements: []
---

Provision MACsec keys for the physical link and assess TLS or HA VPN separately.

## Official statements

- [MACsec for Cloud Interconnect overview &#124; Google Cloud Documentation](<https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/macsec-overview>) · read 2026-12-03
