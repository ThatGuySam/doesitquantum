---
schema_version: 1
id: "gcp-interconnect"
name: "Cloud Interconnect MACsec link keys"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Google Cloud"
parent: "gcp"
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: "Pre-shared keys"
  note: ""
  sources:
    - url: "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/macsec-overview"
      title: "MACsec for Cloud Interconnect overview | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "set up MACsec by creating MACsec pre-shared keys"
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
last_verified: "2026-12-03"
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
---

Provision MACsec keys for the physical link and assess TLS or HA VPN separately.

## Official statements

- [MACsec for Cloud Interconnect overview &#124; Google Cloud Documentation](<https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/macsec-overview>) · read 2026-12-03
