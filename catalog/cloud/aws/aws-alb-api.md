---
schema_version: 3
description: Application Load Balancer distributes HTTP traffic across application targets.
description_source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "aws-alb-api"
name: "Application Load Balancer (CLI, IaC or existing listener)"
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
    - url: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html"
      title: "Security policies for your Application Load Balancer - Elastic Load Balancing"
      published: null
      accessed: "2026-12-03"
      quote: "Security policies with PQ in their names offer hybrid post-quantum key exchange."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RSA / ECDSA (ACM certificates)"
  note: "This covers the documented ACM listener certificate path."
  sources:
    - url: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/https-listener-certificates.html"
      title: "SSL certificates for your Application Load Balancer - Elastic Load Balancing"
      published: null
      accessed: "2026-12-03"
      quote: "ACM supports RSA certificates with 2048, 3072, and 4096-bit key lengths, and all ECDSA certificates."
summary: "Set a PQ listener policy explicitly in infrastructure code and inspect existing listeners."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "customer-configured"
applies_to: "existing-need-action"
effective: "ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09"
console_url: "https://console.aws.amazon.com/ec2/"
how_to_check: "Open the load balancer’s listener settings and read its security policy. Choose a policy with PQ in its name if you need hybrid key exchange."
docs_url: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html"
docs_title: "Application Load Balancer TLS policies"
statements:
  - url: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html"
    title: "Security policies for your Application Load Balancer - Elastic Load Balancing"
    publisher: "Amazon Web Services"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "Security policies with PQ in their names offer hybrid post-quantum key exchange."
headline_scope: tls-leg
scope_sources:
  - id: tls-policy-1
    url: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html
    title: Security policies for your Application Load Balancer - Elastic Load Balancing
    quote: Security policies with PQ in their names offer hybrid post-quantum key exchange.
    published: null
    accessed: 2026-12-03
scopes:
  - id: tls-leg
    label: API-created TLS listener
    operation: tls
    plane: data
    applies_when: An HTTPS listener created programmatically or managed as code.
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
        note: Select a PQ security policy explicitly and review existing listeners.
        since_version: ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09
        algorithm: X25519MLKEM768
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Set a PQ listener policy explicitly in infrastructure code and inspect existing listeners.

## Official statements

- [Security policies for your Application Load Balancer - Elastic Load Balancing](<https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html>) · read 2026-12-03
