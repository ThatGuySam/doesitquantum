---
schema_version: 1
id: "gcp-cdn"
name: "Cloud CDN viewer TLS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Google Cloud"
parent: "gcp"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "2026-10"
  algorithm: "X25519MLKEM768"
  note: ""
  sources:
    - url: "https://docs.cloud.google.com/load-balancing/docs/ssl-policies-concepts"
      title: "SSL policies overview | Cloud Load Balancing | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "Since October 2026 Enabled by default, disabled when set to DEFERRED"
    - url: "https://docs.cloud.google.com/cdn/docs/overview"
      title: "Cloud CDN overview | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "Cloud CDN works with the global external Application Load Balancer or the classic Application Load Balancer"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RSA / ECDSA"
  note: ""
  sources:
    - url: "https://docs.cloud.google.com/load-balancing/docs/ssl-certificates"
      title: "SSL certificates overview | Cloud Load Balancing | Google Cloud Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "the public key algorithm (ECDSA or RSA) of the certificate that the load balancer selected."
summary: "Use the global external or classic Application Load Balancer frontend with its default SSL policy."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "provider-managed"
applies_to: "new-and-existing"
effective: "October 2026"
console_url: "https://console.cloud.google.com/net-services/ssl-policies/list"
how_to_check: "Inspect the SSL policy on the CDN’s load balancer. A DEFERRED policy can turn off the hybrid default."
docs_url: "https://docs.cloud.google.com/load-balancing/docs/use-ssl-policies"
statements:
  - url: "https://docs.cloud.google.com/load-balancing/docs/ssl-policies-concepts"
    title: "SSL policies overview | Cloud Load Balancing | Google Cloud Documentation"
    publisher: "Google Cloud"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Since October 2026, it has been enabled by default in Google Cloud load balancers."
---

Use the global external or classic Application Load Balancer frontend with its default SSL policy.

## Official statements

- [SSL policies overview &#124; Cloud Load Balancing &#124; Google Cloud Documentation](<https://docs.cloud.google.com/load-balancing/docs/ssl-policies-concepts>) · read 2026-12-03
