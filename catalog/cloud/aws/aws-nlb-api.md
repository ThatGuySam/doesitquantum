---
schema_version: 3
description: Network Load Balancer distributes transport-layer traffic across AWS targets.
description_source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/describe-ssl-policies.html
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "aws-nlb-api"
name: "Network Load Balancer (CLI, IaC or existing listener)"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09"
  algorithm: "X25519MLKEM768"
  note: ""
  sources:
    - url: "https://docs.aws.amazon.com/elasticloadbalancing/latest/network/describe-ssl-policies.html"
      title: "Security policies for your Network Load Balancer - Elastic Load Balancing"
      published: null
      accessed: "2026-12-03"
      quote: "Security policies with PQ in their names offer hybrid post-quantum key exchange."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RSA / ECDSA"
  note: ""
  sources:
    - url: "https://docs.aws.amazon.com/elasticloadbalancing/latest/network/tls-listener-certificates.html"
      title: "Server certificates for your Network Load Balancer - Elastic Load Balancing"
      published: null
      accessed: "2026-12-03"
      quote: "Supported key algorithms RSA 1024-bit RSA 2048-bit RSA 3072-bit ECDSA 256-bit ECDSA 384-bit ECDSA 521-bit"
summary: "Set a PQ listener policy explicitly in infrastructure code and inspect existing listeners."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "customer-configured"
applies_to: "existing-need-action"
effective: "ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09"
console_url: "https://console.aws.amazon.com/ec2/"
how_to_check: "Open the load balancer’s listener settings and read its security policy. Choose a policy with PQ in its name if you need hybrid key exchange."
docs_url: "https://docs.aws.amazon.com/elasticloadbalancing/latest/network/describe-ssl-policies.html"
docs_title: "Network Load Balancer TLS policies"
statements:
  - url: "https://docs.aws.amazon.com/elasticloadbalancing/latest/network/describe-ssl-policies.html"
    title: "Security policies for your Network Load Balancer - Elastic Load Balancing"
    publisher: "Amazon Web Services"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Security policies with PQ in their names offer hybrid post-quantum key exchange."
headline_scope: tls-leg
scope_sources:
  - id: tls-policy-1
    url: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/describe-ssl-policies.html
    title: Security policies for your Network Load Balancer - Elastic Load Balancing
    quote: Security policies with PQ in their names offer hybrid post-quantum key exchange.
    published: null
    accessed: 2026-12-03
scopes:
  - id: tls-leg
    label: API-created TLS listener
    operation: tls
    plane: data
    applies_when: A network load balancer TLS listener created programmatically or already in service.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - tls-policy-1
    claims:
      - role: server
        capability: key_exchange
        status: pq-opt-in
        basis: primary
        source_refs:
          - tls-policy-1
        note: Select a PQ TLS policy explicitly and check the existing listener’s configuration.
        since_version: ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09
        algorithm: X25519MLKEM768
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Set a PQ listener policy explicitly in infrastructure code and inspect existing listeners.

## Official statements

- [Security policies for your Network Load Balancer - Elastic Load Balancing](<https://docs.aws.amazon.com/elasticloadbalancing/latest/network/describe-ssl-policies.html>) · read 2026-12-03
