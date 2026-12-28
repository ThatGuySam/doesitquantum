---
schema_version: 3
description: Cloud CDN caches and delivers content using Google's edge network.
description_source: https://docs.cloud.google.com/load-balancing/docs/use-ssl-policies
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "gcp-cdn"
name: "Cloud CDN viewer TLS"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Google Cloud"
parent: "gcp"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "The load balancer has enabled hybrid key exchange by default since October 2026 unless the policy is DEFERRED."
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
last_verified: "2026-12-09"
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
headline_scope: tls-leg
scope_sources:
  - id: tls-policy-1
    url: https://docs.cloud.google.com/load-balancing/docs/ssl-policies-concepts
    title: SSL policies overview | Cloud Load Balancing | Google Cloud Documentation
    quote: Since October 2026 Enabled by default, disabled when set to DEFERRED
    published: null
    accessed: 2026-12-03
  - id: tls-policy-2
    url: https://docs.cloud.google.com/cdn/docs/overview
    title: Cloud CDN overview | Google Cloud Documentation
    quote: Cloud CDN works with the global external Application Load Balancer or the classic Application Load Balancer
    published: null
    accessed: 2026-12-03
scopes:
  - id: tls-leg
    label: Viewer HTTPS
    operation: tls
    plane: data
    applies_when: Cloud CDN on a supported external load balancer with the default policy and a compatible TLS 1.3 client.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - tls-policy-1
      - tls-policy-2
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - tls-policy-1
          - tls-policy-2
        note: Cloud CDN uses the load balancer’s TLS frontend. Google defaults to hybrid key exchange from October 2026 unless the policy defers it.
        since_version: 2026-10
        algorithm: X25519MLKEM768
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Use the global external or classic Application Load Balancer frontend with its default SSL policy.

## Official statements

- [SSL policies overview &#124; Cloud Load Balancing &#124; Google Cloud Documentation](<https://docs.cloud.google.com/load-balancing/docs/ssl-policies-concepts>) · read 2026-12-03
