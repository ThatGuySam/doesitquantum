---
schema_version: 1
id: "aws-alb-console"
name: "Application Load Balancer (new console listener)"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Amazon Web Services"
parent: "aws"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09"
  algorithm: "X25519MLKEM768"
  note: ""
  sources:
    - url: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html"
      title: "Security policies for your Application Load Balancer - Elastic Load Balancing"
      published: null
      accessed: "2026-12-03"
      quote: "Console – The default security policy is ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09."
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
summary: "Keep the console default and connect with a TLS 1.3 client that offers ML-KEM."
last_verified: "2026-12-03"
confidence: "unverified"
---

Keep the console default and connect with a TLS 1.3 client that offers ML-KEM.
