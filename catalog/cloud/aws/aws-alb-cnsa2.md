---
schema_version: 3
description: Application Load Balancer provides configurable TLS security policies for HTTP listeners.
description_source: https://aws.amazon.com/about-aws/whats-new/2026/11/alb-cnsa-2-0-tls-policies/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "aws-alb-cnsa2"
name: "Application Load Balancer CNSA 2.0 interop listener"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "2026-11-20"
  algorithm: "ML-KEM-1024 (pure) with classical fallback"
  note: ""
  sources:
    - url: "https://aws.amazon.com/about-aws/whats-new/2026/11/alb-cnsa-2-0-tls-policies/"
      title: "AWS Application Load Balancer now supports CNSA 2.0 interoperable TLS policies - AWS"
      published: "2026-11-20"
      accessed: "2026-12-03"
      quote: "Post-quantum-capable clients negotiate using CNSA 2.0 ML-KEM-1024"
signatures:
  status: "needs-info"
  since_version: null
  algorithm: null
  note: "AWS announces post-quantum signature support for the policies. Its listener documentation lists RSA and ECDSA certificates and leaves the applicable post-quantum certificate unspecified."
  sources:
    - url: "https://aws.amazon.com/about-aws/whats-new/2026/11/alb-cnsa-2-0-tls-policies/"
      title: "AWS Application Load Balancer now supports CNSA 2.0 interoperable TLS policies - AWS"
      published: "2026-11-20"
      accessed: "2026-12-03"
      quote: "The policies support post-quantum key exchange and digital signatures by default"
    - url: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html#cnsa-2-policies"
      title: "Security policies for your Application Load Balancer - Elastic Load Balancing"
      published: null
      accessed: "2026-12-03"
      quote: "The CNSA 2.0 interop policies use ML-KEM-1024 for key exchange."
    - url: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/https-listener-certificates.html"
      title: "AWS ALB listener certificates"
      published: null
      accessed: "2026-12-03"
      quote: "supports RSA certificates with 2048, 3072, and 4096-bit key lengths, and all ECDSA"
summary: "Select a CNSA 2.0 interop listener policy and verify authentication independently."
last_verified: "2026-12-03"
confidence: "primary"
responsibility: "customer-configured"
console_url: "https://console.aws.amazon.com/ec2/"
docs_url: "https://aws.amazon.com/about-aws/whats-new/2026/11/alb-cnsa-2-0-tls-policies/"
docs_title: "AWS Application Load Balancer now supports CNSA 2.0 interoperable TLS policies - AWS"
how_to_check: "Select a CNSA 2.0 interop listener policy and verify authentication independently."
effective: "2026-11-20"
statements:
  - url: "https://aws.amazon.com/about-aws/whats-new/2026/11/alb-cnsa-2-0-tls-policies/"
    title: "AWS Application Load Balancer now supports CNSA 2.0 interoperable TLS policies - AWS"
    publisher: "Amazon Web Services"
    published: "2026-11-20"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "Post-quantum-capable clients negotiate using CNSA 2.0 ML-KEM-1024, while classical-only clients fall back to CNSA 1.0 ECDHE."
headline_scope: tls-leg
scope_sources:
  - id: tls-policy-1
    url: https://aws.amazon.com/about-aws/whats-new/2026/11/alb-cnsa-2-0-tls-policies/
    title: AWS Application Load Balancer now supports CNSA 2.0 interoperable TLS policies - AWS
    quote: Post-quantum-capable clients negotiate using CNSA 2.0 ML-KEM-1024
    published: 2026-11-20
    accessed: 2026-12-03
scopes:
  - id: tls-leg
    label: CNSA 2.0 TLS listener
    operation: tls
    plane: data
    applies_when: The ALB HTTPS listener uses the explicitly selected CNSA 2.0 policy.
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
        note: Choose the CNSA 2.0 policy. Compatible clients negotiate ML-KEM-1024 and classical clients fall back.
        since_version: 2026-11-20
        algorithm: ML-KEM-1024 (pure) with classical fallback
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Select a CNSA 2.0 interop listener policy and verify authentication independently.

## Official statements

- [AWS Application Load Balancer now supports CNSA 2.0 interoperable TLS policies - AWS](<https://aws.amazon.com/about-aws/whats-new/2026/11/alb-cnsa-2-0-tls-policies/>) · 2026-11-20
