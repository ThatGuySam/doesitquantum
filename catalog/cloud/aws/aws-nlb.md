---
schema_version: 3
description: Network Load Balancer distributes transport-layer traffic across AWS targets.
description_source: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/describe-ssl-policies.html
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-05
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases:
  - cloud/aws-nlb-api
  - cloud/aws-nlb-console
id: aws-nlb
name: Network Load Balancer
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
    - url: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/describe-ssl-policies.html
      title: Security policies for your Network Load Balancer - Elastic Load Balancing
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
  algorithm: RSA / ECDSA
  note: ""
  sources:
    - url: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/tls-listener-certificates.html
      title: Server certificates for your Network Load Balancer - Elastic Load Balancing
      published: null
      accessed: 2026-12-03
      quote: Supported key algorithms RSA 1024-bit RSA 2048-bit RSA 3072-bit ECDSA 256-bit ECDSA 384-bit ECDSA 521-bit
      id: listener-certificates
summary: Hybrid post-quantum key exchange is on by default for TLS listeners created in the AWS console and needs setup for listeners created through the API, CLI or infrastructure as code.
last_verified: 2026-12-09
confidence: primary
responsibility: customer-configured
applies_to: new-and-existing
effective: ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09
console_url: https://console.aws.amazon.com/ec2/
how_to_check: Open the load balancer’s listener settings and read its security policy. Choose a policy with PQ in its name if you need hybrid key exchange.
docs_url: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/describe-ssl-policies.html
docs_title: Network Load Balancer TLS policies
statements:
  - url: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/describe-ssl-policies.html
    title: Security policies for your Network Load Balancer - Elastic Load Balancing
    publisher: Amazon Web Services
    published: null
    accessed: 2026-12-03
    kind: documentation
    quote: Security policies with PQ in their names offer hybrid post-quantum key exchange.
headline_scope: api-listener
scope_sources:
  - id: api-default-policy
    url: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/describe-ssl-policies.html
    title: Security policies for your Network Load Balancer - Elastic Load Balancing
    quote: The default security policy is ELBSecurityPolicy-2016-08.
    published: null
    accessed: 2026-12-05
  - id: hybrid-policy
    url: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/describe-ssl-policies.html
    title: Security policies for your Network Load Balancer - Elastic Load Balancing
    quote: Security policies with PQ in their names offer hybrid post-quantum key exchange.
    published: null
    accessed: 2026-12-03
  - id: console-default-policy
    url: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/describe-ssl-policies.html
    title: Security policies for your Network Load Balancer - Elastic Load Balancing
    quote: The default security policy is ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09
    published: null
    accessed: 2026-12-03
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
    applies_when: A TLS listener provisioned by API, CLI or infrastructure as code. Review the configured policy on any existing listener.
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
        note: AWS documents RSA and ECDSA certificates for TLS listeners.
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: console-listener
    label: Console TLS listener
    operation: tls
    plane: data
    applies_when: New TLS listener created in the AWS console using its default policy and a compatible client.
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
        note: AWS documents RSA and ECDSA certificates for TLS listeners.
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Hybrid post-quantum key exchange is on by default for TLS listeners created in the AWS console and needs setup for listeners created through the API, CLI or infrastructure as code.

- **AWS console.** New TLS listeners use `ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09` by default. Use a compatible TLS 1.3 client to negotiate hybrid key exchange.
- **API, CLI or infrastructure as code.** New TLS listeners use `ELBSecurityPolicy-2016-08` by default. Select a PQ policy explicitly and check the policy on existing listeners.

## Official statements

- [Security policies for your Network Load Balancer - Elastic Load Balancing](<https://docs.aws.amazon.com/elasticloadbalancing/latest/network/describe-ssl-policies.html>) · read 2026-12-03
