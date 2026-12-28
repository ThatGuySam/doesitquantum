---
schema_version: 3
description: Application Load Balancer distributes HTTP traffic across application targets.
description_source: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-05
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases:
  - cloud/aws-alb-api
  - cloud/aws-alb-cnsa2
  - cloud/aws-alb-console
id: aws-alb
name: Application Load Balancer
kind: cloud-service
ecosystem: cloud
vendor: Amazon Web Services
parent: aws
uses_public_key_crypto: yes
key_exchange:
  status: pq-opt-in
  requires: [setting]
  since_version: ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09
  algorithm: X25519MLKEM768
  note: Select a PQ policy explicitly when provisioning through the API, CLI or infrastructure as code. Check the policy on existing listeners.
  sources:
    - url: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html
      title: Security policies for your Application Load Balancer - Elastic Load Balancing
      published: null
      accessed: 2026-12-03
      quote: Security policies with PQ in their names offer hybrid post-quantum key exchange.
    - url: "https://raw.githubusercontent.com/boto/botocore/a1a37e61ef9a4226b844441df81215ffb07c59ff/botocore/data/elbv2/2015-12-01/service-2.json"
      title: "AWS Elastic Load Balancing v2 CreateListener SslPolicy"
      published: null
      accessed: "2026-12-28"
      quote: "We recommend <code>ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09</code>, which supports TLS 1.3 and TLS 1.2 and offers hybrid post-quantum key exchange."
signatures:
  status: not-pq
  since_version: null
  algorithm: RSA / ECDSA (ACM certificates)
  note: The documented standard listener certificate path uses RSA or ECDSA. See the CNSA 2.0 scope for AWS’s separate announcement and the open certificate question.
  sources:
    - url: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/https-listener-certificates.html
      title: SSL certificates for your Application Load Balancer - Elastic Load Balancing
      published: null
      accessed: 2026-12-03
      quote: ACM supports RSA certificates with 2048, 3072, and 4096-bit key lengths, and all ECDSA certificates.
      id: listener-certificates
summary: Hybrid post-quantum key exchange is on by default for HTTPS listeners created in the AWS console and needs setup for listeners created through the API, CLI or infrastructure as code.
last_verified: 2026-12-09
confidence: primary
responsibility: customer-configured
applies_to: new-and-existing
effective: ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09
console_url: https://console.aws.amazon.com/ec2/
how_to_check: Open the load balancer’s listener settings and read its security policy. Choose a policy with PQ in its name if you need hybrid key exchange.
docs_url: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html
docs_title: Application Load Balancer TLS policies
statements:
  - url: https://aws.amazon.com/about-aws/whats-new/2026/11/alb-cnsa-2-0-tls-policies/
    title: AWS Application Load Balancer now supports CNSA 2.0 interoperable TLS policies - AWS
    publisher: Amazon Web Services
    published: 2026-11-20
    accessed: 2026-12-03
    kind: announcement
    quote: Post-quantum-capable clients negotiate using CNSA 2.0 ML-KEM-1024, while classical-only clients fall back to CNSA 1.0 ECDHE.
  - url: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html
    title: Security policies for your Application Load Balancer - Elastic Load Balancing
    publisher: Amazon Web Services
    published: null
    accessed: 2026-12-03
    kind: documentation
    quote: Security policies with PQ in their names offer hybrid post-quantum key exchange.
headline_scope: api-listener
scope_sources:
  - id: api-default-policy
    url: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html
    title: Security policies for your Application Load Balancer - Elastic Load Balancing
    quote: The default security policy is ELBSecurityPolicy-2016-08.
    published: null
    accessed: 2026-12-05
  - id: hybrid-policy
    url: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html
    title: Security policies for your Application Load Balancer - Elastic Load Balancing
    quote: Security policies with PQ in their names offer hybrid post-quantum key exchange.
    published: null
    accessed: 2026-12-03
  - id: console-default-policy
    url: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html
    title: Security policies for your Application Load Balancer - Elastic Load Balancing
    quote: The default security policy is ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09
    published: null
    accessed: 2026-12-03
  - id: cnsa-key-exchange
    url: https://aws.amazon.com/about-aws/whats-new/2026/11/alb-cnsa-2-0-tls-policies/
    title: AWS Application Load Balancer now supports CNSA 2.0 interoperable TLS policies - AWS
    quote: Post-quantum-capable clients negotiate using CNSA 2.0 ML-KEM-1024
    published: 2026-11-20
    accessed: 2026-12-03
  - url: https://aws.amazon.com/about-aws/whats-new/2026/11/alb-cnsa-2-0-tls-policies/
    title: AWS Application Load Balancer now supports CNSA 2.0 interoperable TLS policies - AWS
    published: 2026-11-20
    accessed: 2026-12-03
    quote: The policies support post-quantum key exchange and digital signatures by default
    id: cnsa-signature-announcement
  - url: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html#cnsa-2-policies
    title: Security policies for your Application Load Balancer - Elastic Load Balancing
    published: null
    accessed: 2026-12-03
    quote: The CNSA 2.0 interop policies use ML-KEM-1024 for key exchange.
    id: cnsa-policy
  - url: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/https-listener-certificates.html
    title: AWS ALB listener certificates
    published: null
    accessed: 2026-12-03
    quote: supports RSA certificates with 2048, 3072, and 4096-bit key lengths, and all ECDSA
    id: cnsa-certificates
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/boto/botocore/a1a37e61ef9a4226b844441df81215ffb07c59ff/botocore/data/elbv2/2015-12-01/service-2.json"
    title: "AWS Elastic Load Balancing v2 CreateListener SslPolicy"
    published: null
    accessed: "2026-12-28"
    quote: "We recommend <code>ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09</code>, which supports TLS 1.3 and TLS 1.2 and offers hybrid post-quantum key exchange."
scopes:
  - id: api-listener
    label: API, CLI or infrastructure as code listener
    operation: tls
    plane: data
    applies_when: An HTTPS listener provisioned by API, CLI or infrastructure as code. Review the configured policy on any existing listener.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - api-default-policy
    claims:
      - role: server
        capability: key_exchange
        status: pq-opt-in
        basis: primary
        source_refs:
          - api-default-policy
          - hybrid-policy
          - key-exchange-setup
        note: New listeners use ELBSecurityPolicy-2016-08 by default. Select a PQ policy explicitly and review the configured policy on existing listeners.
        since_version: ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09
        algorithm: X25519MLKEM768
      - role: server
        capability: signatures
        from_capability: signatures
        source_refs:
          - listener-certificates
        note: AWS documents RSA and ECDSA certificates for HTTPS listeners using the standard policies.
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: console-listener
    label: Console TLS listener
    operation: tls
    plane: data
    applies_when: New HTTPS listener created in the AWS console with the default policy and a compatible client.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - console-default-policy
    claims:
      - role: server
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - console-default-policy
          - hybrid-policy
        note: New listeners use ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09 by default. Hybrid key exchange requires a compatible TLS 1.3 client.
        since_version: ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09
        algorithm: X25519MLKEM768
      - role: server
        capability: signatures
        from_capability: signatures
        source_refs:
          - listener-certificates
        note: AWS documents RSA and ECDSA certificates for HTTPS listeners using the standard policies.
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: cnsa2-listener
    label: CNSA 2.0 TLS listener
    operation: tls
    plane: data
    applies_when: The ALB HTTPS listener uses the explicitly selected CNSA 2.0 policy.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - cnsa-key-exchange
    claims:
      - role: server
        capability: key_exchange
        status: pq-opt-in
        basis: primary
        source_refs:
          - cnsa-key-exchange
        note: Choose the CNSA 2.0 policy. Compatible clients negotiate ML-KEM-1024 and classical clients fall back.
        since_version: 2026-11-20
        algorithm: ML-KEM-1024 (pure) with classical fallback
      - role: server
        capability: signatures
        status: needs-info
        basis: primary
        source_refs:
          - cnsa-signature-announcement
          - cnsa-policy
          - cnsa-certificates
        note: AWS announces post-quantum signature support for the policies. Its listener documentation lists RSA and ECDSA certificates and leaves the applicable post-quantum certificate unspecified.
        algorithm: null
        since_version: null
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
statement_hosts:
  - aws.amazon.com
---

Hybrid post-quantum key exchange is on by default for HTTPS listeners created in the AWS console and needs setup for listeners created through the API, CLI or infrastructure as code.

- **AWS console.** New HTTPS listeners use `ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09` by default. Use a compatible TLS 1.3 client to negotiate hybrid key exchange.
- **API, CLI or infrastructure as code.** New HTTPS listeners use `ELBSecurityPolicy-2016-08` by default. Select a PQ policy explicitly and check the policy on existing listeners.
- **CNSA 2.0 interop policy.** Select this policy explicitly for ML-KEM-1024 and verify authentication independently.

## Official statements

- [AWS Application Load Balancer now supports CNSA 2.0 interoperable TLS policies - AWS](<https://aws.amazon.com/about-aws/whats-new/2026/11/alb-cnsa-2-0-tls-policies/>) · 2026-11-20
- [Security policies for your Application Load Balancer - Elastic Load Balancing](<https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html>) · read 2026-12-03
